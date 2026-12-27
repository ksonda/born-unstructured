---
title: "Provisional, Subject to Revision"
published: 2026-12-26
summary: "Three nursery sensors, two parents who lost track of time, and the kind of data reconciliation problem that standards exist to solve."
draft: false

observations:
  - id: observation-27
    text: "At 4 a.m. neither parent knew when the baby had last eaten. Nobody had logged it. We were pretty sure it was at the third wake-up."
    observedBy: dad
    about: [baby, night-feeding, feeding-log, last-fed-time]
  - id: observation-28
    text: "With the SNOO running, its rocking invalidates the Nanit's breathing tracking."
    observedBy: dad
    about: [snoo, nanit, degraded-by-actuator]
  - id: observation-29
    text: "On our subscription tier, the Nanit shows nothing from before midnight."
    observedBy: dad
    about: [nanit, temporal-coverage, subscription-truncated]
  - id: observation-30
    text: "The Owlet stayed on all night, and its history includes the hours before midnight."
    observedBy: dad
    about: [owlet, temporal-coverage]
  - id: observation-31
    text: "At 1:45 a.m. the SNOO showed continuous sleep and the Nanit showed an empty bassinet. Somebody had lifted him out without turning the SNOO off."
    observedBy: dad
    about: [snoo, nanit, empty-bassinet, bassinet-occupancy]
  - id: observation-32
    text: "None of the three devices has an open API, a bulk export or a schema in common with the other two."
    observedBy: dad
    about: [snoo, nanit, owlet, vendor-lock-in]
  - id: observation-33
    text: "Both parents know that three sensors for one baby is overkill. The same house keeps six muppies on staff for two jobs."
    observedBy: dad
    about: [snoo, nanit, owlet, muppy]

# What the devices logged, and what we made of it. Published as sosa:Observation.
readings:
  - id: reading-owlet-2320
    of: baby
    property: sleep-state
    sensor: owlet
    result: "Awake"
    at: "2026-12-25T23:20:00-05:00"
    qualifiers: [uncalibrated-proxy]
    status: approved
    wakeUp: 1
  - id: reading-snoo-2320
    of: baby
    property: distress-state
    sensor: snoo
    result: "Upset"
    at: "2026-12-25T23:20:00-05:00"
    status: approved
    wakeUp: 1
  - id: reading-nanit-premidnight
    of: baby
    property: bassinet-occupancy
    sensor: nanit
    qualifiers: [subscription-truncated, degraded-by-actuator]
    status: provisional
    note: "Everything before midnight. Not available on our plan."
  - id: reading-snoo-0145
    of: baby
    property: distress-state
    sensor: snoo
    result: "Calm"
    at: "2026-12-26T01:45:00-05:00"
    qualifiers: [empty-bassinet]
    status: rejected
    wakeUp: 2
    note: "Accurate, in that an empty bassinet is calm."
  - id: reading-nanit-0145
    of: baby
    property: bassinet-occupancy
    sensor: nanit
    result: "Empty"
    at: "2026-12-26T01:45:00-05:00"
    status: approved
    wakeUp: 2
  - id: reading-nanit-0255
    of: baby
    property: bassinet-occupancy
    sensor: nanit
    result: "Empty"
    at: "2026-12-26T02:55:00-05:00"
    status: approved
    wakeUp: 3
  - id: reading-owlet-0255
    of: baby
    property: sleep-state
    sensor: owlet
    result: "Awake"
    at: "2026-12-26T02:55:00-05:00"
    qualifiers: [uncalibrated-proxy]
    status: approved
    wakeUp: 3
  - id: reading-last-fed
    of: baby
    property: last-fed-time
    result: "2026-12-26T02:55:00-05:00"
    status: approved
    wakeUp: 3
    derivedFrom:
      [reading-nanit-0255, reading-owlet-0255, reading-nanit-0145, reading-snoo-0145, reading-owlet-2320, reading-snoo-2320]
    by: dad

claims:
  - id: claim-last-fed-0255
    label: "He last ate at 2:55 a.m., at the third wake-up of the night"
    short: "2:55 a.m."
    about: [last-fed-time, night-feeding, baby]
    attributedTo: dad
  - id: claim-secondary-use
    label: "Ask a sensor a question it wasn't built for, and its design tradeoffs become your data quality problem"
    short: "your data quality problem"
    about: [secondary-use, snoo, nanit, owlet, streamgage]
    attributedTo: dad
  - id: claim-no-export
    label: "If you can't export the raw observations, somebody else owns your monitoring network"
    short: "somebody else's network"
    about: [vendor-lock-in, snoo, nanit, owlet, data-standards]
    attributedTo: dad

assessments:
  - id: assessment-17
    claim: claim-last-fed-0255
    by: dad
    stance: endorses
    evidence: [observation-27, observation-29, observation-30, observation-31]
    note: "Approved, for a value reconstructed from three apps at 4 a.m."
  - id: assessment-18
    claim: claim-secondary-use
    by: dad
    stance: endorses
    evidence: [observation-28, observation-29, observation-31]
  - id: assessment-19
    claim: claim-no-export
    by: dad
    stance: endorses
    evidence: [observation-29, observation-32]
---

At 4:00 AM [the baby](thing:baby) starts fussing, and neither of us has any idea when [he last ate](thing:last-fed-time).

We did feed him. We just lost track of when. If you're trading shifts in the dark on three hours of sleep, 1:15 and 2:45 feel identical, and nobody remembered to tap the button in the tracking app. For a newborn the gap matters, because the rule of thumb is a feeding every two to three hours.[^1] If it's been one hour, we let him settle. If it's been three, the lights go on.

With no [feeding log](thing:feeding-log) and no reliable memory, we have to reconstruct our own [night](thing:night-feeding) from what we do know. [He ate the last time he woke up, and we're *pretty sure* that was the third wake-up of the night.](obs:observation-27)

So two adults are looking at three apps in a 10-by-12 room, trying to work out when we were last awake. None of the three can say, largely because none of them was designed to track feeding, and none of them measures sleep directly.

[We know this is overkill.](obs:observation-33) In our defense, we're trying to optimize everyone's sleep while worrying about SIDS,[^2] which is not a combination that leads to restraint. We're also just the type. This house keeps six nearly identical sloths, [the muppies](thing:muppy), on staff to cover [two jobs](post:not-all-sloths-are-muppies). By that standard, three sensors for one baby is running lean.

## What's in the room

For most of human history, parents monitored newborns by looking and listening. Our nursery has more telemetry per square foot than a USGS [super gage](thing:super-gage).[^3] There's a $1,995 [robotic bassinet](thing:snoo), which we got secondhand for about a third of that. There's an overhead [computer-vision camera](thing:nanit), and there's an FDA-cleared [pulse oximeter](thing:owlet) strapped to his left foot.[^4] We have instrumented a newborn like an experimental watershed, with a gage on the foot, a satellite overhead, and a bassinet that moves the ground under both of them. The whole stack can't answer a question that a sticky note and a pen would have covered.

![A white mesh bassinet with a wood band on wire legs](/images/posts/snoo.jpg) ![A white camera on an arm at the top of a wall-mounted pole, looking down](/images/posts/nanit.jpg) ![A mint green sensor sock wrapped around a baby's foot, with a pulse and oxygen reading overlaid](/images/posts/owlet.jpg)

*The monitoring network: dam, satellite, gage. Product photos from [Happiest Baby](https://www.happiestbaby.com/products/snoo-smart-bassinet), [Nanit](https://www.nanit.com/products/nanit-pro-camera) and [Owlet](https://owletcare.com/products/owlet-dream-sock). This is not our nursery.*

## Repurposed sensors

Nobody wants to infer feeding times from a bassinet, a baby monitor and a pulse oximeter. You do it because the primary measurement, a parent's memory or a manual log, failed.

This happens constantly with environmental data.[^5] Data collected for one operational purpose gets [repurposed for a different analysis](thing:secondary-use). A [streamgage](thing:streamgage) installed for flood warning gets drafted into drought modeling. [Once you ask a sensor network a question it wasn't built for, every design tradeoff somebody made becomes your data quality problem.](claim:claim-secondary-use)

The nursery has the same problem, plus one more, which is that our sensors interfere with each other.

### The SNOO is built to detect distress

The SNOO is a smart bassinet that notices [when a baby is upset](thing:distress-state) and rocks him back to calm. It's an actuator first and a sensor second,[^6] like a dam operator who releases water upstream of a gage and then logs the resulting hydrograph as natural flow.

It also has no weight sensor or camera to confirm there's a baby in it, so it's open to operator error. If one of us lifts him out at 1:45 AM to feed him and forgets to hit the off button, the SNOO logs forty-five minutes of uninterrupted "sleep" for an empty bassinet. A field technician can get the same result by pulling a [water quality sonde](thing:sonde) out of a river and leaving it logging in a bucket in the back of the truck.

![A SNOO daily log screen: a loop of the day's hours, mostly filled in with blue blocks, with totals for sleep underneath](/images/posts/snoo-app-log.jpg)

*The daily log, in Happiest Baby's own example from the [App Store](https://apps.apple.com/us/app/happiest-baby/id1562132169). Blue is sleep. Nothing on it says whether anybody is in there.*

### The Nanit is built for live monitoring

If the SNOO is a dam with a gage on it, the Nanit is the satellite. It hangs overhead, never touches anything, and can tell you what's there as long as it has a clear view. It's a camera marketed for motion and breathing tracking. [The SNOO's constant rocking invalidates the breathing tracking](obs:observation-28), so for us it's a live baby monitor for when we're out of the room. Actual satellites have this problem too. NASA's [soil moisture satellite](thing:smap) listens for a faint natural signal in a radio band where nobody is allowed to transmit, and still has to filter out [the people who do](thing:radio-frequency-interference).[^7]

The Nanit is a good live monitor, and because it's a camera, it's the closest thing we have to [ground truth](thing:ground-truth). In [remote sensing](thing:remote-sensor), ground truth is what you check the satellite against. In our bedroom, it's the satellite. It can tell [a baby in a bassinet from an empty mattress](thing:bassinet-occupancy). But at 4:00 AM we need an archive, and [our subscription tier cuts off the accessible history at `00:00`. Everything before midnight is gone.](obs:observation-29)

In hydrology that's an artificial boundary on the [period of record](thing:temporal-coverage).[^8] If Wake-up #1 happened at 11:20 PM, the Nanit can't help us count to three.

![A Nanit timeline screen listing events in order: taken out of bed asleep, woke up, sound detected, caregiver is helping](/images/posts/nanit-app-timeline.jpg)

*Nanit's example timeline, from the [App Store](https://apps.apple.com/us/app/nanit/id1137885597), where the pitch is "Rewind and rewatch every second." On our plan, every second starts at midnight.*

### The Owlet is built to sound an alarm

The Owlet is a pulse-oximetry sock that alerts on breathing or oxygen problems. We bought it only to fill the gap the SNOO created in the Nanit.

[It stayed on his foot all night and it doesn't paywall the hours before midnight](obs:observation-30), so on paper it has a complete period of record.

It's also a remote sensor, from about a millimeter away. Like any pulse oximeter, it shines [red and infrared light](thing:red-and-infrared-light) into his foot and works out his [blood oxygen](thing:blood-oxygen) from the ratio between them. [Landsat](thing:landsat) judges the [health of a cornfield](thing:vegetation-health) with nearly the same two colors, from 438 miles up.[^9]

![Satellite image of irrigated fields near Garden City, Kansas: hundreds of circles, some bright red, some white, on a green and brown background](/images/posts/landsat-garden-city.jpg)

*Fields near Garden City, Kansas, seen by Landsat 7 in September 2000. Near-infrared light is shown as red, so the red circles are healthy crops. Image: NASA/GSFC/Landsat.*

Pulse and blood oxygen are what the sock was built and reviewed for. The trouble is that we're asking a medical alarm to be a sleep tracker, and sleep is one more inference on top. It infers [sleep](thing:sleep-state) from [heart rate and movement](thing:heart-rate-and-movement) using a model we can't see, and newborns spend about half their sleep in [active sleep](thing:active-sleep), twitching and squirming while completely unconscious.[^10]

Water people know this as [proxy](thing:proxy-measurement) uncertainty. A sonde doesn't measure [suspended sediment](thing:suspended-sediment). It measures [turbidity](thing:turbidity), and somebody has to do the calibration that connects the two.[^11] Satellites have to be calibrated against measurements on the ground for the same reason. Without that step, a continuous record is mostly a very confident-looking chart.

![An Owlet screen with four stacked traces: sleep state at the top, then oxygen, pulse rate and movement](/images/posts/owlet-app-trends.jpg)

*Owlet's example, from the [App Store](https://apps.apple.com/us/app/owlet-dream/id1590590105). Sleep state gets the top row, above the signals it's inferred from, and nothing marks it as the odd one out.*

## Reconstructing the night

No single device can tell us when Wake-up #3 happened. The humans broke the record, by not logging the feed and not turning off the SNOO, and the humans are also the only ones who can fix it. So at 4:00 AM we do [QA/QC](thing:qa-qc) by hand.

1. **Before midnight.** The Nanit is blind here, so we fill its gap from the other two, the way you'd patch a cloudy satellite image with a pass from a different satellite. We compare the Owlet's activity spikes against the SNOO's session starts. An Owlet spike that lines up with the SNOO ramping up, or actually being turned off, confirms Wake-up #1 at 11:20 PM.
2. **The empty bassinet.** After midnight we can use the Nanit, as a plain camera, to audit the SNOO. [At 1:45 AM the SNOO shows continuous blue "sleep" and the Nanit shows an empty bassinet.](obs:observation-31) We throw out that interval and log Wake-up #2.
3. **Wake-up #3.** With two wake-ups established, we look for the next time the Nanit sees him lifted out and the Owlet agrees. That's 2:55 AM.

![Timeline from 11 PM to 4 AM. The SNOO logs upset at 11:20 and sleep from 1:45 to 2:30, which is rejected. The Nanit has no data before midnight and shows an empty bassinet at 1:45 and 2:55. The Owlet logs awake at 11:20 and 2:55. Three wake-ups result, the last at 2:55.](/images/posts/night-timeline.jpg)

*Our hydrograph. Drawn from the readings below, not a screenshot, because no app can show all three.*

[His last feed was therefore just over an hour ago](claim:claim-last-fed-0255), well inside the two-to-three-hour window. He isn't overdue to eat. He's just noisy.

## None of it exports

I'd rather have written a ten-line Python script to join the three time series than compare three phone apps by eye at 4:00 AM. I couldn't, because none of these devices will give me my own data. The word for how products get this way is [enshittification](thing:enshittification),[^12] and nursery hardware is a textbook case. You pay luxury-appliance prices for the sensors and then rent access to what they recorded, from three clouds that don't talk to each other.

- **The SNOO charges for features that used to be free.** Happiest Baby built a bassinet durable enough to support a thriving secondhand market, which is where we got ours, then responded by putting some of the app behind a $19.99-a-month subscription.[^13] You own the motor and the mesh, and they rent you the `if` statements.
- **The Nanit charges for the period of record.** The camera on our wall already captured last night, but our subscription tier decides how much of it we get to see.[^14]
- **The Owlet won't show its work.** It records heart rate and blood oxygen all night, and I get a smoothed chart in an app, with no way to inspect the model that decides when he's awake.[^15]

[So I have three connected sensors in my own house, with no open APIs, no bulk exports and no shared schema.](obs:observation-32) I cannot run a `JOIN` on my own baby.

Public environmental monitoring gets [stuck](thing:vendor-lock-in) the same way. A municipality buys expensive field sensors from a proprietary vendor and then finds the telemetry lives in a closed cloud portal, with no open standard for getting it out,[^16] no bulk download, and a 30-day retention window unless it keeps paying. When the contract ends or the vendor changes its pricing tiers, the period of record goes with it.

It can go the other way. The USGS used to charge for Landsat scenes, $600 apiece at one point, and moved about 20,000 of them a year. In 2008 it opened [the whole archive](thing:open-archive) for free, and that became more than two million a year.[^17] Same satellites, same pictures. They got a hundred times more use once people could have them.

[If you can't export the raw observations, somebody else owns your monitoring network.](claim:claim-no-export)

## Provisional data and data standards

When [the USGS](thing:usgs) publishes real-time streamgage data, it labels it [provisional and subject to revision](thing:provisional-data). [The approved record](thing:approved-record) only arrives after a hydrographer has gone through and accounted for the anomalies. Along the way, values carry [codes that say what's wrong with them](thing:qualifier-code), like `Ice` for a gage that's frozen.[^18]

The satellite side of the agency does the same thing. A new Landsat 8 scene goes into a Real-Time tier within hours, and moves to a permanent tier once it's been reprocessed with better calibration. Every scene also comes with [a quality band](thing:pixel-quality-band), an extra layer that says, pixel by pixel, whether you're looking at the ground, a cloud, a cloud's shadow or snow.[^19]

![Satellite image of Scotland with snow on the mountains, a bank of cloud covering the west coast and smaller clouds over the North Sea](/images/posts/scotland-snow-and-cloud.jpg)

*Scotland in February 2013, from NASA's Aqua satellite. Some of the white is snow and some is cloud, and it matters which. Image: NASA/GSFC/Jeff Schmaltz/MODIS Land Rapid Response Team.*

Parenting apps skip all of this, and so do bad environmental dashboards. They take raw, provisional telemetry, often from a sensor built for some other job, and draw it with the confidence of an approved record. The SNOO app has no [`EmptyBassinet`](thing:empty-bassinet) code. The Nanit has no [`DegradedByActuator`](thing:degraded-by-actuator) flag, and nothing at midnight that says [`SubscriptionTruncated`](thing:subscription-truncated). The Owlet's sleep bars don't say [`UncalibratedProxy`](thing:uncalibrated-proxy).

It took this much forensic work to reconcile three devices for one baby in one bedroom. A river basin might be monitored by forty local utilities, state agencies and federal programs, all collecting data under different mandates, with undocumented QA/QC, conflicting periods of record, and proprietary limits on access. A lot of people work on [standardizing data](thing:data-standards) so that this gets easier, in water and well outside it.[^20]

Nobody has to buy the same sensor for this to work. What each record does need is a statement of what it was collected for, where it came from, what interfered with it, how good it is, and whether anyone has approved it. Then whoever has a real question at 4:00 AM can reconcile the records instead of guessing.

## Adding it to the graph

This blog doesn't pick one winning app for the household log. All three devices' readings go into the graph, each with what it was reported as measuring, its [qualifier codes](thing:nursery-qualifiers), and whether anyone has approved it.[^21] Our 4:00 AM reconciliation goes in as one more reading, derived from the others and approved by a person.[^22]

The SNOO's empty-bassinet reading is marked rejected, and it stays in. It's evidence for the answer, because a bassinet that's calm and empty is a baby who's somewhere else, eating.

::graph::

If you'd like to audit the night yourself, [the query page](page:query) has three examples: every flagged reading, where the last feeding time came from, and which sensors contradicted each other.[^23]

The baby is still asleep, and we're still inside the feeding window. Next time, we swear, we'll write it down.

[^1]: **Feeding intervals.** Newborn stomachs are tiny and they burn through calories fast, so the rule we go by is every two to three hours, and wake him if he sleeps past that. The American Academy of Pediatrics says [most bottle-fed newborns eat every two to three hours](https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/How-often-and-how-much-should-your-baby-eat.aspx), and breastfed ones about every two. It also says crying isn't always hunger, and to watch the baby rather than the clock when you can. This is not an advice blog. Ask your pediatrician.

[^2]: **Monitors and SIDS.** The monitors are for our nerves. The American Academy of Pediatrics [doesn't recommend home cardiorespiratory monitors as a way to prevent SIDS](https://www.healthychildren.org/English/news/Pages/safe-sleep-back-is-best-avoid-soft-bedding-inclined-surfaces-and-bedsharing.aspx). What it does recommend is putting the baby on his back, on a firm, flat surface with no soft bedding, in the parents' room but not in their bed.

[^3]: **Super gages.** An ordinary streamgage measures how high a river is and how much water is in it. A [super gage](https://www.usgs.gov/centers/pennsylvania-water-science-center/science/pennsylvania-super-gages) adds continuous water-quality sensors, and uses statistical models to estimate things that are hard to measure in real time, such as sediment and nutrients. It's the most instrumented a river usually gets.

[^4]: **The equipment.** The bassinet is a [SNOO](https://www.happiestbaby.com/products/snoo-smart-bassinet), which runs closed-loop sound and motion control. The $1,995 is the list price for a new one. It does go on sale, and was $1,396.50 when I checked in late December 2026. The camera is a [Nanit](https://www.nanit.com/), which streams encrypted 1080p video to the cloud. The oximeter is an [Owlet Dream Sock](https://www.owletcare.com/fda-clearance). Together that's three Wi-Fi devices, three separate cloud backends, two recurring subscriptions, and push notifications set to wake us if his heart rate does anything odd.

    On "FDA-cleared": the Dream Sock went through the FDA's [De Novo process](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/denovo.cfm?ID=DEN220091), the route for a new kind of device with nothing equivalent already on the market. What was reviewed is the pulse rate and oxygen monitoring. That's a separate thing from how well it tells sleep from wakefulness, which is what we're using it for.

[^5]: **Repurposed data.** The usual term is secondary use. Streamgages aren't the only data that gets repurposed. Grab samples, which are bottles of water collected by hand to show compliance with a permit, get stretched to assess the ecology of a whole watershed.

[^6]: **Sensors and actuators.** A sensor turns something about the world into data. An actuator turns data into something happening in the world. A thermostat is both, and so is the SNOO, and any device that's both will change the thing it's measuring. The [W3C's sensor ontology](https://www.w3.org/TR/vocab-ssn/) has a class for each, and this blog's graph files the SNOO under both.

[^7]: **Radio frequency interference.** SMAP (Soil Moisture Active Passive) measures the faint [microwave energy](thing:microwave-emission) the ground gives off, which changes with how wet the soil is. It works between 1400 and 1427 MHz, a band protected for exactly this kind of science, and its data are [still corrupted](https://ntrs.nasa.gov/api/citations/20180004893/downloads/20180004893.pdf) by illegal transmissions inside the band and spillover from outside it. Interference makes the ground look warmer, which makes the [soil](thing:soil-moisture) look drier than it is. The satellite was built with special hardware to detect it, because an earlier mission had shown it would be needed. The Nanit has no such hardware for the SNOO.

[^8]: **Period of record.** The span of time for which a monitoring site has data. It's one of the first things a hydrologist asks about, because it decides which questions the data can answer. You can't estimate a hundred-year flood from ten years of record, or count to three from a record that starts after one. The water version of our midnight cutoff is a state data portal built for real-time flood awareness, which shows a rolling 24-hour window and drops or paywalls the rest.

[^9]: **Two colors, two jobs.** Blood that's carrying oxygen absorbs less red light and more infrared than blood that isn't, so a pulse oximeter [compares the two](https://pmc.ncbi.nlm.nih.gov/articles/PMC11330276), usually around 660 and 940 nanometers. Healthy leaves absorb red light and reflect near-infrared, so a satellite does [a similar comparison](https://www.usgs.gov/landsat-missions/landsat-normalized-difference-vegetation-index) and calls it NDVI, the Normalized Difference Vegetation Index. In both cases the instrument measures light and the thing you care about is inferred. An oximeter is calibrated against actual blood samples, which is a kind of ground truth nobody at our house is volunteering for.

[^10]: **Active sleep.** Newborn sleep is [split about evenly](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/phases-of-sleep.aspx) between active (REM) sleep and quiet sleep. In the active half, arms and legs twitch, the eyes move under the lids, and breathing gets irregular. From across a dark room it looks a lot like waking up. From inside a sock it apparently does too.

[^11]: **Turbidity and sediment.** Turbidity is how cloudy the water is, and suspended sediment is how much solid material it's carrying. The first is easy to measure continuously and the second isn't. The standard USGS method ([Rasmussen and others, 2009](https://doi.org/10.3133/tm3C4)) is to take physical sediment samples across a range of conditions, regress them against the turbidity sensor's readings at the same moments, and use the fitted model to turn continuous turbidity into continuous sediment. The model is specific to the site, and it gets reviewed and published. Substitute "sleep" for "sediment" and that's the documentation I'd like from the Owlet.

[^12]: **Enshittification.** Cory Doctorow [coined it in 2022](https://en.wikipedia.org/wiki/Enshittification) for the way online platforms decay. They're good to their users until the users are locked in, and then they aren't. The American Dialect Society made it the 2023 Word of the Year. He was writing about platforms, but a bassinet with a login is a platform.

[^13]: **What's behind the SNOO paywall.** Happiest Baby introduced the [Premium subscription](https://happiestbaby.com/pages/shipping-returns) in July 2024. New buyers get nine months free, and secondhand owners pay from the start. By the company's [own list](https://happiestbaby-support-us.gorgias.help/en-US/what-is-the-difference-between-the-free-and-premium-versions-of-the-happiest-baby-app-2540756), the motion limiter and manual logging are free, and weaning mode, automatic sleep tracking and the daily log are Premium. People who bought new before the change are supposed to get Premium free for every child. If it doesn't show up in the app, the company's [answer to complaints](https://www.bbb.org/us/ca/los-angeles/profile/baby-accessories/happiest-baby-inc-1216-900687/complaints?page=7) was to contact customer service with their order information. None of that covers people who, like us, bought one secondhand.

[^14]: **What's behind the Nanit paywall.** Continuous video history means upgrading to Memories ($120 a year) or Milestones ($300 a year). As of this month, [Nanit's comparison table](https://support.nanit.com/en_us/what-is-the-difference-between-the-different-nanit-insights-plans-SJylmn0Kgg) gives zero days of it on the Sleep plan, two on Memories and seven on Milestones. Exporting the sleep data as a CSV isn't supported at any price, and video clips have to be downloaded one at a time, which makes it hard to leave without losing your archive.

[^15]: **What the Owlet keeps.** The Dream Sock captures a useful physiological time series every second. There's no public API and no CSV or JSON export, and no way to see how those vitals turn into orange "awake" bars. The raw data sits in Owlet's cloud on a rolling retention window.

[^16]: **SensorThings.** The [OGC SensorThings API](https://www.ogc.org/standards/sensorthings) is [an open standard](thing:sensorthings-api) for reading observations and metadata from sensors of any make over the web. The model is close to the one this blog uses for its readings: a Thing has Datastreams, a Datastream comes from a Sensor and is about an ObservedProperty, and it's made of Observations. If all three devices spoke it, this post would have been the ten-line script.

[^17]: **Opening the Landsat archive.** Landsat is a series of satellites that has photographed the planet's land since 1972. NASA builds and launches them and the USGS runs them and keeps the data. When Landsat 7 went up in 1999, the USGS [set the price at $600 a scene](https://science.nasa.gov/?p=1160674). Under an earlier attempt at commercialization it had [gone as high as $6,000](https://science.nasa.gov/mission/landsat/open-data/). The before-and-after numbers are [the agency's own](https://www.usgs.gov/programs/national-land-imaging-program/nli-fees-and-landsat-data-products), which also says that charging again would cost more than giving the data away.

[^18]: **What goes wrong, and the codes for it.** Sensors drift, ice jams skew stage readings, biofouling blinds turbidity probes, and rating curves (the fitted relationship between a river's height and its flow) shift after floods. The USGS marks this with [status codes](https://help.waterdata.usgs.gov/codes-and-parameters/instantaneous-and-daily-value-status-codes) like `Eqp` for an equipment malfunction, `Ice` for ice and `Bkw` for backwater, and [qualification codes](https://help.waterdata.usgs.gov/codes-and-parameters/instantaneous-value-qualification-code-uv_rmk_cd) like `e` for a value that was edited or estimated, `P` for provisional and `A` for approved. There's also `Dry`, which has no nursery equivalent.

[^19]: **Tiers and quality bands.** Landsat 8 scenes are [available four to six hours](https://www.usgs.gov/landsat-missions/landsat-collection-2) after they're taken, in the Real-Time tier. After reprocessing they move to Tier 1, which is good enough to compare through time, or Tier 2, which isn't. The [quality band](https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands) is called `QA_PIXEL`, and it packs flags for cloud, cloud shadow, snow and water into one number per pixel. Most analyses start by using it to throw pixels out, which is called cloud masking. Step 2 of our reconstruction, where we discard the SNOO's empty-bassinet interval, is cloud masking with a worse user interface.

[^20]: **Some of the people working on this.** The [Water Quality Portal](https://www.epa.gov/waterdata/water-quality-portal-modernization-quick-reference-guide), run by the EPA, the USGS and the National Water Quality Monitoring Council, takes results from more than 1,700 providers and serves them in [one common format](thing:water-quality-portal). The [Internet of Water](https://internetofwater.org/) is a [coalition](thing:internet-of-water) working on how public water data in the U.S. is shared and connected. The [FAIR principles](https://pmc.ncbi.nlm.nih.gov/articles/PMC4792175/), published in 2016, ask that research data be [findable, accessible, interoperable and reusable](thing:fair-principles), and leave the how to everybody else. The SensorThings API, from an earlier note, covers sensors of any kind.

    The one that fits a nursery best is from health care. [FHIR](https://hl7.org/fhir/observation.html), pronounced "fire," is [the standard for exchanging health records](thing:fhir). An observation in FHIR has to say whether it's preliminary or final, it can name the device that made it, and if the value is missing there's a field for why. That's `Provisional`, the SNOO and `SubscriptionTruncated`, already worked out by somebody else.

[^21]: **How the readings are modeled.** Until now this graph only held people's observations and opinions. Sensor readings are a new kind of record, and these are the first eight. They use two W3C ontologies, [SOSA/SSN](thing:sosa-ssn) for sensors and what they observe, and [PROV-O](thing:prov-o) for where a value came from. Each reading is a `sosa:Observation` with a feature of interest (the baby), an observed property (such as bassinet occupancy), a sensor, a result and a time. SOSA's core terms don't cover data quality, so the qualifier codes and the approval status are this site's own, listed on [the vocabulary page](page:vocab). The site already had something called an Observation, meaning a person's report, so the two are kept apart.

    One simplification: the feature of interest is the baby in every reading, though you could argue that bassinet occupancy is a fact about the bassinet.

[^22]: **The readings, in Turtle.** Here are six of the eight. The other two are the 11:20 PM readings behind Wake-up #1.

    ```turtle
    @prefix id:   <https://ksonda.github.io/born-unstructured/id/> .
    @prefix bu:   <https://ksonda.github.io/born-unstructured/vocab#> .
    @prefix sosa: <http://www.w3.org/ns/sosa/> .
    @prefix prov: <http://www.w3.org/ns/prov#> .
    @prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

    # Nanit: breathing tracking invalidated by the SNOO's rocking; nothing kept from before midnight
    id:reading-nanit-premidnight a sosa:Observation ;
        sosa:hasFeatureOfInterest id:baby ;
        sosa:observedProperty id:bassinet-occupancy ;
        sosa:madeBySensor id:nanit ;
        bu:dataQualifierCode id:subscription-truncated, id:degraded-by-actuator ;
        bu:approvalStatus bu:Provisional .

    # 1:45 AM, Wake-up #2: the SNOO logs calm, but the Nanit shows the bassinet is empty
    id:reading-snoo-0145 a sosa:Observation ;
        sosa:hasFeatureOfInterest id:baby ;
        sosa:observedProperty id:distress-state ;
        sosa:madeBySensor id:snoo ;
        sosa:hasSimpleResult "Calm" ;
        sosa:resultTime "2026-12-26T01:45:00-05:00"^^xsd:dateTime ;
        bu:dataQualifierCode id:empty-bassinet ;   # nursery equivalent of USGS 'Eqp'
        bu:approvalStatus bu:Rejected .

    id:reading-nanit-0145 a sosa:Observation ;
        sosa:hasFeatureOfInterest id:baby ;
        sosa:observedProperty id:bassinet-occupancy ;
        sosa:madeBySensor id:nanit ;
        sosa:hasSimpleResult "Empty" ;
        sosa:resultTime "2026-12-26T01:45:00-05:00"^^xsd:dateTime ;
        bu:approvalStatus bu:Approved .

    # 2:55 AM, Wake-up #3: the Nanit sees him lifted out, and the Owlet agrees he's awake
    id:reading-nanit-0255 a sosa:Observation ;
        sosa:hasFeatureOfInterest id:baby ;
        sosa:observedProperty id:bassinet-occupancy ;
        sosa:madeBySensor id:nanit ;
        sosa:hasSimpleResult "Empty" ;
        sosa:resultTime "2026-12-26T02:55:00-05:00"^^xsd:dateTime ;
        bu:approvalStatus bu:Approved .

    id:reading-owlet-0255 a sosa:Observation ;
        sosa:hasFeatureOfInterest id:baby ;
        sosa:observedProperty id:sleep-state ;
        sosa:madeBySensor id:owlet ;
        sosa:hasSimpleResult "Awake" ;
        sosa:resultTime "2026-12-26T02:55:00-05:00"^^xsd:dateTime ;
        bu:dataQualifierCode id:uncalibrated-proxy ;
        bu:approvalStatus bu:Approved .

    # The reconciliation. Calling this the third wake-up depends on the first two, so they're sources too.
    id:reading-last-fed a sosa:Observation ;
        sosa:hasFeatureOfInterest id:baby ;
        sosa:observedProperty id:last-fed-time ;
        sosa:hasSimpleResult "2026-12-26T02:55:00-05:00"^^xsd:dateTime ;
        prov:wasDerivedFrom id:reading-nanit-0255, id:reading-owlet-0255,
            id:reading-nanit-0145, id:reading-snoo-0145,
            id:reading-owlet-2320, id:reading-snoo-2320 ;
        prov:wasAttributedTo id:dad ;
        bu:wakeUpOrdinal 3 ;
        bu:approvalStatus bu:Approved .
    ```

[^23]: **The queries, in SPARQL.** These run as written against the live graph. The first returns all flagged or rejected readings.

    ```sparql
    PREFIX sosa: <http://www.w3.org/ns/sosa/>
    PREFIX bu:   <https://ksonda.github.io/born-unstructured/vocab#>

    SELECT ?obs ?sensor ?qualifier ?status
    WHERE {
      ?obs a sosa:Observation ;
           sosa:madeBySensor ?sensor ;
           bu:dataQualifierCode ?qualifier ;
           bu:approvalStatus ?status .
    }
    ORDER BY ?sensor ?qualifier
    ```

    The second traces the last feeding time back to every reading it was worked out from.

    ```sparql
    PREFIX sosa: <http://www.w3.org/ns/sosa/>
    PREFIX prov: <http://www.w3.org/ns/prov#>
    PREFIX id:   <https://ksonda.github.io/born-unstructured/id/>
    PREFIX bu:   <https://ksonda.github.io/born-unstructured/vocab#>

    SELECT ?inferredFeedTime ?wakeUpNumber ?sourceObs ?sourceSensor ?sourceResult ?sourceStatus
    WHERE {
      ?claim sosa:observedProperty id:last-fed-time ;
             sosa:hasSimpleResult ?inferredFeedTime ;
             bu:wakeUpOrdinal ?wakeUpNumber ;
             prov:wasDerivedFrom ?sourceObs .

      ?sourceObs sosa:madeBySensor ?sourceSensor ;
                 sosa:hasSimpleResult ?sourceResult ;
                 bu:approvalStatus ?sourceStatus .
    }
    ```

    The third finds pairs of sensors that reported at the same moment, where one was approved and the other wasn't.

    ```sparql
    PREFIX sosa: <http://www.w3.org/ns/sosa/>
    PREFIX bu:   <https://ksonda.github.io/born-unstructured/vocab#>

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
    }
    ```
