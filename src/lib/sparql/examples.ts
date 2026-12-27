/**
 * Worked examples for the SPARQL page. Each one runs against the published
 * dataset as it is; the prefixes are filled in from the site's own address.
 */
export interface SparqlExample {
  id: string;
  title: string;
  /** What the reader should expect back. */
  note: string;
  query: string;
}

export function sparqlPrefixes(idBase: string, vocabBase: string): string {
  return [
    `PREFIX id: <${idBase}>`,
    `PREFIX bu: <${vocabBase}>`,
    'PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>',
    'PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>',
    'PREFIX owl: <http://www.w3.org/2002/07/owl#>',
    'PREFIX skos: <http://www.w3.org/2004/02/skos/core#>',
    'PREFIX prov: <http://www.w3.org/ns/prov#>',
    'PREFIX sosa: <http://www.w3.org/ns/sosa/>',
    'PREFIX dcterms: <http://purl.org/dc/terms/>',
    'PREFIX schema: <https://schema.org/>',
  ].join('\n');
}

export function sparqlExamples(idBase: string, vocabBase: string): SparqlExample[] {
  const prefixes = sparqlPrefixes(idBase, vocabBase);
  const q = (body: string) => `${prefixes}\n\n${body.trim()}\n`;
  return [
    {
      id: 'positions',
      title: 'Where everyone currently stands',
      note: 'The latest assessment per person per claim: the one with no later assessment after it.',
      query: q(`
SELECT ?claim ?claimLabel ?person ?stance ?date WHERE {
  ?a a bu:Assessment ;
     bu:assesses ?claim ;
     prov:wasAttributedTo ?person ;
     bu:stance ?stance ;
     schema:datePublished ?date ;
     bu:sequence ?seq .
  ?claim rdfs:label ?claimLabel .
  FILTER NOT EXISTS {
    ?later bu:assesses ?claim ;
           prov:wasAttributedTo ?person ;
           bu:sequence ?laterSeq .
    FILTER (?laterSeq > ?seq)
  }
}
ORDER BY ?claim ?person`),
    },
    {
      id: 'roster',
      title: 'Who is qualified for which shift',
      note: 'Roles and the individual loveys currently filling them. The role keeps its identifier; the roster is what changes.',
      query: q(`
SELECT ?role ?roleLabel ?lovey WHERE {
  ?role a bu:Role ;
        rdfs:label ?roleLabel .
  OPTIONAL { ?lovey bu:fills ?role }
}
ORDER BY ?roleLabel ?lovey`),
    },
    {
      id: 'open',
      title: 'Questions nobody will commit to',
      note: 'Claims where every position on record is “has not decided”.',
      query: q(`
SELECT ?claim ?label WHERE {
  ?claim a bu:Claim ;
         rdfs:label ?label .
  ?a bu:assesses ?claim ;
     bu:stance bu:Undecided .
  FILTER NOT EXISTS {
    ?other bu:assesses ?claim ;
           bu:stance ?stance .
    FILTER (?stance != bu:Undecided)
  }
}
ORDER BY ?label`),
    },
    {
      id: 'withdrawn',
      title: 'Things Dad subsequently withdrew',
      note: 'Claims with an earlier strong endorsement and a later withdrawal by the same person.',
      query: q(`
SELECT ?claimLabel ?endorsedOn ?withdrawnOn ?note WHERE {
  ?before bu:assesses ?claim ;
          prov:wasAttributedTo id:dad ;
          bu:stance bu:StronglyEndorses ;
          schema:datePublished ?endorsedOn ;
          bu:sequence ?s1 .
  ?after bu:assesses ?claim ;
         prov:wasAttributedTo id:dad ;
         bu:stance bu:Withdraws ;
         schema:datePublished ?withdrawnOn ;
         bu:sequence ?s2 .
  ?claim rdfs:label ?claimLabel .
  OPTIONAL { ?after rdfs:comment ?note }
  FILTER (?s2 > ?s1)
}
ORDER BY ?withdrawnOn`),
    },
    {
      id: 'saga',
      title: 'The muppy registry, in full',
      note: 'Every observation about a muppy, a role or Messy New, in the order it was published.',
      query: q(`
SELECT DISTINCT ?date ?observer ?what WHERE {
  ?observation a bu:Observation ;
               dcterms:description ?what ;
               prov:wasAttributedTo ?observer ;
               schema:datePublished ?date ;
               schema:about ?thing .
  FILTER (?thing IN (id:muppy, id:messy-muppy, id:flat-muppy, id:big-muppy, id:messy-new))
}
ORDER BY ?date ?what`),
    },
    {
      id: 'names',
      title: 'Things with suspiciously many names',
      note: 'Everything ranked by the number of other names on record.',
      query: q(`
SELECT ?thing ?label (COUNT(?alias) AS ?names) (GROUP_CONCAT(?alias; separator=" / ") AS ?aliases) WHERE {
  ?thing rdfs:label ?label ;
         skos:altLabel ?alias .
}
GROUP BY ?thing ?label
ORDER BY DESC(?names) ?label`),
    },
    {
      id: 'unasserted',
      title: 'Is anything claimed actually asserted?',
      note: 'Checks whether any claim’s subject, predicate and object also appear as a bare triple. It should say no: claims describe statements without making them.',
      query: q(`
ASK {
  ?claim a bu:Claim ;
         rdf:subject ?s ;
         rdf:predicate ?p ;
         rdf:object ?o .
  ?s ?p ?o .
}`),
    },
    {
      id: 'lineage',
      title: 'What was made from what, by whom, and when',
      note: 'Every copy the graph asserts, in PROV\'s long form: the source, the kind of activity that made the copy, who was responsible and when, where anyone knows. An empty "who" means nobody knows, like whoever first sang Brother John in English. A copy that is only claimed does not come back, because recording a claim does not assert it.',
      query: q(`
SELECT ?copyLabel ?kindLabel ?sourceLabel (GROUP_CONCAT(?agentLabel; separator=", ") AS ?who) ?when WHERE {
  VALUES ?qualified { prov:qualifiedDerivation prov:qualifiedPrimarySource prov:qualifiedQuotation }
  ?copy ?qualified ?how .
  ?how prov:entity ?source ;
       prov:hadActivity ?activity .
  ?activity a ?kind .
  ?kind rdfs:subClassOf prov:Activity ;
        rdfs:label ?kindLabel .
  ?copy rdfs:label ?copyLabel .
  ?source rdfs:label ?sourceLabel .
  OPTIONAL { ?activity prov:wasAssociatedWith ?agent . ?agent rdfs:label ?agentLabel }
  OPTIONAL { ?activity dcterms:date ?when }
}
GROUP BY ?copyLabel ?kindLabel ?sourceLabel ?when
ORDER BY STR(?when)`),
    },
    {
      id: 'flagged',
      title: 'Sensor readings with something wrong with them',
      note: 'Every reading that carries a qualifier code, and what the 4 a.m. review decided about it. From “Provisional, Subject to Revision.”',
      query: q(`
SELECT ?obs ?sensor ?qualifier ?status
WHERE {
  ?obs a sosa:Observation ;
       sosa:madeBySensor ?sensor ;
       bu:dataQualifierCode ?qualifier ;
       bu:approvalStatus ?status .
}
ORDER BY ?sensor ?qualifier`),
    },
    {
      id: 'last-fed',
      title: 'When did he last eat, and who says so?',
      note: 'The reconciled feeding time, with every sensor reading it was worked out from. One of the sources was rejected, and that is part of the evidence.',
      query: q(`
SELECT ?inferredFeedTime ?wakeUpNumber ?sourceObs ?sourceSensor ?sourceResult ?sourceStatus
WHERE {
  ?claim sosa:observedProperty id:last-fed-time ;
         sosa:hasSimpleResult ?inferredFeedTime ;
         bu:wakeUpOrdinal ?wakeUpNumber ;
         prov:wasDerivedFrom ?sourceObs .

  ?sourceObs sosa:madeBySensor ?sourceSensor ;
             sosa:hasSimpleResult ?sourceResult ;
             bu:approvalStatus ?sourceStatus .
}`),
    },
    {
      id: 'contradictions',
      title: 'Sensors that disagreed at the same moment',
      note: 'Pairs of devices reporting at the same time where one was approved and the other was not.',
      query: q(`
SELECT ?time ?sensorA ?propA ?resultA ?statusA ?sensorB ?propB ?resultB ?statusB
WHERE {
  ?obsA a sosa:Observation ;
        sosa:resultTime ?time ;
        sosa:madeBySensor ?sensorA ;
        sosa:observedProperty ?propA ;
        sosa:hasSimpleResult ?resultA ;
        bu:approvalStatus ?statusA .

  ?obsB a sosa:Observation ;
        sosa:resultTime ?time ;
        sosa:madeBySensor ?sensorB ;
        sosa:observedProperty ?propB ;
        sosa:hasSimpleResult ?resultB ;
        bu:approvalStatus ?statusB .

  FILTER (?sensorA != ?sensorB && ?statusA != ?statusB)
  FILTER (STR(?obsA) < STR(?obsB))
}`),
    },
    {
      id: 'crying',
      title: 'Why is the baby crying?',
      note: 'The permanent query. It has been run after every post and has never returned a row.',
      query: q(`
SELECT ?cause WHERE {
  id:baby bu:criesBecause ?cause .
}`),
    },
  ];
}
