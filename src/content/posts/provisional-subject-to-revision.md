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

At 4:00 AM [the baby](thing:baby) starts fussing, and neither of us can remember when [he last ate](thing:last-fed-time).

[He ate the last time he woke up. We're *pretty sure* that was the third time.](obs:observation-27) On three hours of sleep, 1:15 and 2:45 are, as far as I'm concerned, the same time of night.

We have a [feeding log](thing:feeding-log) for precisely this reason, since we take turns with the [night feedings](thing:night-feeding). All you have to do is tap a button on your phone. Neither of us did.

The rule of thumb we're going by is a feeding every two to three hours.[^1] If it's been an hour, we give him a chance to settle. At three hours we turn on the lights.

So two adults in a 10-by-12 room are comparing three phone apps to find out when we were last awake.

We were worried about SIDS[^2] and trying to get some sleep. [We both think three is excessive.](obs:observation-33) That's saying something in a household that needs six nearly identical stuffed sloths, [the muppies](thing:muppy), to do [two jobs](post:not-all-sloths-are-muppies).

## What's in the room

Our bedroom has more telemetry per square foot than a USGS [super gage](thing:super-gage).[^3] We have a [SNOO](thing:snoo), a robotic bassinet that lists for $1,995. Ours cost about a third of that secondhand. There's a [Nanit](thing:nanit) camera over the bassinet and an [Owlet](thing:owlet), an FDA-cleared pulse oximeter, strapped to his left foot.[^4]

![A white mesh bassinet with a wood band on wire legs](/images/posts/snoo.jpg) ![A white camera on an arm at the top of a wall-mounted pole, looking down](/images/posts/nanit.jpg) ![A mint green sensor sock wrapped around a baby's foot, with a pulse and oxygen reading overlaid](/images/posts/owlet.jpg)

*Product photos from [Happiest Baby](https://www.happiestbaby.com/products/snoo-smart-bassinet), [Nanit](https://www.nanit.com/products/nanit-pro-camera) and [Owlet](https://owletcare.com/products/owlet-dream-sock).*

## Repurposed sensors

If you work with environmental data, you spend a fair amount of time trying to answer questions that didn't occur to whoever installed the equipment.[^5] Somebody puts in a [streamgage](thing:streamgage) to warn people when the river floods. Years later somebody else [uses the same record](thing:secondary-use) to model drought.

[Once you ask a sensor network a question it wasn't built for, every design tradeoff somebody made becomes your data quality problem.](claim:claim-secondary-use)

I had no particular expectation that a bassinet, a camera or a pulse oximeter could tell me when we fed the baby. Counting how many times he woke up seemed reasonable enough, though. As it turns out, none of the three measures sleep directly, and the bassinet interferes with the camera.

### The bassinet

The SNOO listens for [signs of distress](thing:distress-state) and rocks the baby to calm him down. That makes it an actuator as well as a sensor.[^6] To interpret the record you need to know what the motor was doing, much as you'd want to know when a dam released water if you were looking at the flow downstream.

The more immediate problem is that there's no weight sensor or camera in the SNOO. If you take him out and forget to turn it off, the app keeps logging sleep.

The field equivalent would be to pull a [water quality sonde](thing:sonde) out of a river and leave it running in a bucket in the back of the truck. You could get a very good record of conditions in the bucket.

![A SNOO daily log screen: a loop of the day's hours, mostly filled in with blue blocks, with totals for sleep underneath](/images/posts/snoo-app-log.jpg)

*Happiest Baby's example of a daily log, from the [App Store](https://apps.apple.com/us/app/happiest-baby/id1562132169). Blue means sleep.*

### The camera

The Nanit tracks motion and breathing. [The rocking of the SNOO makes the breathing measurements unreliable](obs:observation-28), so we use the camera mainly to see what's going on when we're out of the room.

For comparison, NASA's [soil moisture satellite](thing:smap) listens for a faint natural signal in a radio band in which nobody is allowed to transmit. It carries special hardware to detect [the people who do](thing:radio-frequency-interference).[^7]

Usually in [remote sensing](thing:remote-sensor) you check the view from overhead against a measurement on the ground. In our bedroom the view from overhead is the closest we get to [ground truth](thing:ground-truth). I can look at the video and tell [whether there's a baby in the bassinet](thing:bassinet-occupancy).

At 4:00 AM I want to see the video from last night. [On our subscription, the earliest I can go back is midnight.](obs:observation-29) A hydrologist would call that the start of the [period of record](thing:temporal-coverage).[^8] If the first time he woke up was at 11:20 PM, I'm going to be off by one.

![A Nanit timeline screen listing events in order: taken out of bed asleep, woke up, sound detected, caregiver is helping](/images/posts/nanit-app-timeline.jpg)

*Nanit's example timeline, from the [App Store](https://apps.apple.com/us/app/nanit/id1137885597). “Rewind and rewatch every second.” On our plan, every second starts at midnight.*

### The sock

The reason we bought the Owlet in the first place was that the Nanit couldn't track his breathing while the SNOO was rocking him. The sock alerts us to problems with his pulse rate or oxygen level.

[It stayed on his foot all night, and the Owlet lets us see what happened before midnight.](obs:observation-30) That gives us a record long enough to count the wake-ups, provided the sock can tell when he's awake.

The Owlet estimates his [blood oxygen](thing:blood-oxygen) from the relative amounts of [red and infrared light](thing:red-and-infrared-light) absorbed in his foot. [Landsat](thing:landsat) uses almost the same two colors to estimate [how well a field of corn is doing](thing:vegetation-health), from 438 miles up.[^9]

![Satellite image of irrigated fields near Garden City, Kansas: hundreds of circles, some bright red, some white, on a green and brown background](/images/posts/landsat-garden-city.jpg)

*Fields near Garden City, Kansas, seen by Landsat 7 in September 2000. Near-infrared light is shown as red, so the red circles are healthy crops. Image from NASA/GSFC/Landsat.*

Pulse rate and blood oxygen are what the FDA reviewed. To decide whether he's [asleep](thing:sleep-state), the Owlet uses [heart rate and movement](thing:heart-rate-and-movement). About half of a newborn's sleep is [active sleep](thing:active-sleep), during which he twitches and squirms.[^10] How often does the model count that as a wake-up?

There's a fairly routine way of answering that kind of question in water quality monitoring. We use [turbidity](thing:turbidity), or how cloudy the water is, as a [proxy](thing:proxy-measurement) for [suspended sediment](thing:suspended-sediment). A sensor measures turbidity continuously. Every so often somebody goes out and takes a water sample to see how much sediment is actually in it.

I can look up the USGS model for a particular site and see how well the estimates agree with the samples.[^11] I'd like to be able to do that for the sock.

![An Owlet screen with four stacked traces: sleep state at the top, then oxygen, pulse rate and movement](/images/posts/owlet-app-trends.jpg)

*Owlet's [App Store](https://apps.apple.com/us/app/owlet-dream/id1590590105) example puts the estimate of sleep at the top. Two of the rows below it, pulse rate and movement, are what went into the estimate.*

## Reconstructing the night

We start with the part of the night the camera won't show us and work forward. I've reconstructed the individual readings here to show how we did the [QA/QC](thing:qa-qc).

1. **11:20 PM.** The Owlet shows him awake just as the SNOO starts rocking harder. That gives us the first wake-up, filling in the gap in the Nanit record much as you'd fill a cloudy patch in one satellite image with a clear view from another.
2. **1:45 AM.** [The SNOO shows uninterrupted sleep. On the Nanit we can see an empty bassinet.](obs:observation-31) One of us picked him up and left the SNOO running. We count the second wake-up and throw out 45 minutes of recorded sleep.
3. **2:55 AM.** The next time the camera shows him out of the bassinet, the Owlet has him awake. We count that as the third wake-up.

![Timeline from 11 PM to 4 AM. The SNOO logs upset at 11:20 and sleep from 1:45 to 2:30, which is rejected. The Nanit has no data before midnight and shows an empty bassinet at 1:45 and 2:55. The Owlet logs awake at 11:20 and 2:55. Three wake-ups result, the last at 2:55.](/images/posts/night-timeline.jpg)

*Our reconstruction, drawn from the readings in the graph below. None of the apps gives us this view.*

That puts [his last feeding at 2:55 AM](claim:claim-last-fed-0255), an hour and five minutes ago. By our reckoning he isn't overdue for a feeding.

## Getting the data out

Having failed to make a single entry in a log, I'd have been quite happy to write a Python script to join the three time series. It should take about ten lines, assuming you can get past the first one, where you read in the data.

We paid for the equipment, and now we pay for access to parts of the record it produces. Cory Doctorow calls this sort of deterioration in a product [enshittification](thing:enshittification).[^12]

The SNOO has held up well enough that there's a secondhand market for it. For those of us who bought one that way, the daily log is among the features that used to be free and now cost $19.99 a month.[^13]

With the Nanit, I can pay for a longer period of record.[^14] The Owlet gives me a smoothed chart of the whole night. I can't get the underlying time series out or see how the model decided he was awake.[^15]

[None of the three offers an open API or a bulk download, and they don't share a schema.](obs:observation-32) We did the join by eye.

A town can get [locked in](thing:vendor-lock-in) much the same way. It buys a set of field instruments and gets a login to the vendor's website. There's no standard way to retrieve the data,[^16] no bulk download, and the price includes, say, 30 days of history. When the contract runs out, the town gets to keep the instruments. How much of the record it keeps depends on what it managed to save along the way. [If you can't export the raw observations, somebody else owns your monitoring network.](claim:claim-no-export)

For an idea of how much use you can discourage by charging for access, consider Landsat. At $600 a scene, the USGS distributed about 20,000 Landsat images a year. In 2008 it made [the whole archive](thing:open-archive) available free of charge. Annual distribution went up to more than two million scenes.[^17]

## What provisional means

One thing I appreciate about [the USGS](thing:usgs) is that it tells you, right there on the streamgage page, that the data are [provisional and subject to revision](thing:provisional-data). A hydrographer has to go through the readings and account for anything odd before they become part of [the approved record](thing:approved-record). Even an individual value can come with a [qualifier](thing:qualifier-code). If ice affected the measurement, for example, you'll see `Ice`.[^18]

The same agency makes a Landsat 8 scene available within hours, then reprocesses it with better calibration. Each scene comes with [a pixel quality band](thing:pixel-quality-band) that lets me check, among other things, whether the patch of white I'm looking at is snow on the ground or a cloud in the way.[^19]

![Satellite image of Scotland with snow on the mountains, a bank of cloud covering the west coast and smaller clouds over the North Sea](/images/posts/scotland-snow-and-cloud.jpg)

*Snow in the Scottish mountains and clouds over the west coast and the North Sea, February 2013. NASA's Aqua satellite. Credit to NASA/GSFC/Jeff Schmaltz/MODIS Land Rapid Response Team.*

I'd like the same courtesy from the bassinet. The 45 minutes we've just thrown out are exactly the same shade of blue as the hours he actually slept. You see the same thing on environmental dashboards. A line drawn through a set of provisional readings looks just as convincing as a line drawn through the ones a hydrographer has checked.

For our purposes I'd mark the SNOO interval [`EmptyBassinet`](thing:empty-bassinet). The Nanit has two separate problems, [`DegradedByActuator`](thing:degraded-by-actuator) for the breathing data and [`SubscriptionTruncated`](thing:subscription-truncated) for the video history. I'd give the Owlet's sleep estimate [`UncalibratedProxy`](thing:uncalibrated-proxy), since I have no way to check the calibration myself.

We own all three instruments, and we know, to within one person, who left the SNOO on. Now suppose you're trying to make sense of the data from a river basin where forty utilities, state agencies and federal programs are taking measurements for their own purposes. Their records cover different years. Some document how they check the data, some don't, and some have to pay a vendor for anything older than a month.

This is a good part of what people who work on [data standards](thing:data-standards) are trying to sort out, in water and elsewhere.[^20] I don't need forty agencies to buy the same instrument. I'd like to know what each one set out to measure, where the value came from, what might have interfered with it and whether anyone has reviewed it.

## What went into the graph

I've put all three devices' accounts of the night in the graph. Each reading has a place for [qualifier codes](thing:nursery-qualifiers) and a status indicating what we decided to do with it.[^21] The last feeding time goes in as a reading in its own right. It points back to the six readings we used to work it out, and I'm the one who approved it.[^22]

One of those six is the SNOO reading I rejected. I've kept it because if you look at the SNOO log you'll have a perfectly reasonable objection to my arithmetic. According to the bassinet, he slept right through the second wake-up.

::graph::

On [the query page](page:query) you can pull up the flagged readings, trace the feeding time back to its sources, or find the point at which two sensors disagreed.[^23]

I keep coming back to the words *pretty sure* in the second paragraph. We can check the time of the third wake-up against two devices. The part about feeding him that time comes from us. If we fed him the second time he woke up, I'd move the feeding back an hour and ten minutes, to 1:45 AM, without changing a single reading from any of the devices.

[^1]: **Feeding intervals.** Newborn stomachs are tiny and they burn through calories fast, so the rule we go by is every two to three hours, and wake him if he sleeps past that. The American Academy of Pediatrics says [most bottle-fed newborns eat every two to three hours](https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/How-often-and-how-much-should-your-baby-eat.aspx), and breastfed ones about every two. It also says crying isn't always hunger, and to watch the baby rather than the clock when you can. This is not an advice blog. Ask your pediatrician.

[^2]: **Monitors and SIDS.** The monitors are for our nerves. The American Academy of Pediatrics [doesn't recommend home cardiorespiratory monitors as a way to prevent SIDS](https://www.healthychildren.org/English/news/Pages/safe-sleep-back-is-best-avoid-soft-bedding-inclined-surfaces-and-bedsharing.aspx). What it does recommend is putting the baby on his back, on a firm, flat surface with no soft bedding, in the parents' room but not in their bed.

[^3]: **Super gages.** An ordinary streamgage records the height of the river, which can be used to estimate how much water is flowing past. A [super gage](https://www.usgs.gov/centers/pennsylvania-water-science-center/science/pennsylvania-super-gages) adds continuous water-quality sensors, and uses statistical models to estimate things that are hard to measure in real time, such as sediment and nutrients.

[^4]: **The equipment.** The bassinet is a [SNOO](https://www.happiestbaby.com/products/snoo-smart-bassinet), which runs closed-loop sound and motion control. The $1,995 is the list price for a new one. It does go on sale, and was $1,396.50 when I checked in late December 2026. The camera is a [Nanit](https://www.nanit.com/), which streams encrypted 1080p video to the cloud. The oximeter is an [Owlet Dream Sock](https://www.owletcare.com/fda-clearance). Together that's three Wi-Fi devices, three separate cloud backends, two recurring subscriptions, and push notifications set to wake us if his heart rate does anything odd.

    The Dream Sock went through the FDA's [De Novo process](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/denovo.cfm?ID=DEN220091), the route for a new kind of device with nothing equivalent already on the market. What was reviewed is the pulse rate and oxygen monitoring. That's a separate thing from how well it tells sleep from wakefulness, which is what we're using it for.

[^5]: **Repurposed data.** The usual term is secondary use. Another example would be trying to assess the ecology of a whole watershed from bottles of water somebody collected by hand to show compliance with a permit.

[^6]: **Sensors and actuators.** A sensor detects a change in the world. An actuator makes one. In the SNOO, the microphone picks up the crying and the motor rocks the bassinet. The [W3C's sensor ontology](https://www.w3.org/TR/vocab-ssn/) has a class for each, and this blog's graph files the SNOO under both.

[^7]: **Radio frequency interference.** SMAP (Soil Moisture Active Passive) measures the faint [microwave energy](thing:microwave-emission) the ground gives off, which changes with how wet the soil is. It works between 1400 and 1427 MHz, a band protected for exactly this kind of science, and its data are [still corrupted](https://ntrs.nasa.gov/api/citations/20180004893/downloads/20180004893.pdf) by illegal transmissions inside the band and spillover from outside it. Interference makes the ground look warmer, which makes the [soil](thing:soil-moisture) look drier than it is. The satellite was built with special hardware to detect it, because an earlier mission had shown it would be needed.

[^8]: **Period of record.** The span of time for which a monitoring site has data. It's one of the first things a hydrologist asks about, because it decides which questions the data can answer. With ten years of observations, for example, there's a good deal of uncertainty in your estimate of a hundred-year flood. The water version of our midnight cutoff is a state data portal built for real-time flood awareness, which shows a rolling 24-hour window and drops or paywalls the rest.

[^9]: **Red and infrared light.** Blood that's carrying oxygen absorbs less red light and more infrared than blood that isn't, so a pulse oximeter [compares the two](https://pmc.ncbi.nlm.nih.gov/articles/PMC11330276), usually around 660 and 940 nanometers. Healthy leaves absorb red light and reflect near-infrared, so a satellite does [a similar comparison](https://www.usgs.gov/landsat-missions/landsat-normalized-difference-vegetation-index) and calls it NDVI, the Normalized Difference Vegetation Index. In both cases the instrument measures light and the thing you care about is inferred. For a pulse oximeter the ground truth comes from blood samples.

[^10]: **Active sleep.** Newborn sleep is [split about evenly](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/phases-of-sleep.aspx) between active (REM) sleep and quiet sleep. In the active half, arms and legs twitch, the eyes move under the lids, and breathing gets irregular. From across a dark room it looks a lot like waking up.

[^11]: **Turbidity and sediment.** Turbidity is how cloudy the water is, and suspended sediment is how much solid material it's carrying. The first is easy to measure continuously and the second isn't. The standard USGS method ([Rasmussen and others, 2009](https://doi.org/10.3133/tm3C4)) is to take physical sediment samples across a range of conditions, regress them against the turbidity sensor's readings at the same moments, and use the fitted model to turn continuous turbidity into continuous sediment. The model is specific to the site, and it gets reviewed and published.

[^12]: **Enshittification.** Cory Doctorow [coined it in 2022](https://en.wikipedia.org/wiki/Enshittification) for the way online platforms decay. They're good to their users until the users are locked in, and then they aren't. The American Dialect Society made it the 2023 Word of the Year. He was writing about platforms, but a bassinet with a login is a platform.

[^13]: **What's behind the SNOO paywall.** Happiest Baby introduced the [Premium subscription](https://happiestbaby.com/pages/shipping-returns) in July 2024. New buyers get nine months free, and secondhand owners pay from the start. By the company's [own list](https://happiestbaby-support-us.gorgias.help/en-US/what-is-the-difference-between-the-free-and-premium-versions-of-the-happiest-baby-app-2540756), the motion limiter and manual logging are free, and weaning mode, automatic sleep tracking and the daily log are Premium. People who bought new before the change are supposed to get Premium free for every child. If it doesn't show up in the app, the company's [answer to complaints](https://www.bbb.org/us/ca/los-angeles/profile/baby-accessories/happiest-baby-inc-1216-900687/complaints?page=7) was to contact customer service with their order information. None of that covers people who, like us, bought one secondhand.

[^14]: **What's behind the Nanit paywall.** Continuous video history means upgrading to Memories ($120 a year) or Milestones ($300 a year). In December 2026, [Nanit's comparison table](https://support.nanit.com/en_us/what-is-the-difference-between-the-different-nanit-insights-plans-SJylmn0Kgg) gives zero days of it on the Sleep plan, two on Memories and seven on Milestones. Exporting the sleep data as a CSV isn't supported at any price, and video clips have to be downloaded one at a time, which makes it hard to leave without losing your archive.

[^15]: **What the Owlet keeps.** The Dream Sock records a measurement every second. There's no public API and no CSV or JSON export, and no way to see how those vitals turn into orange "awake" bars. The raw data sits in Owlet's cloud on a rolling retention window.

[^16]: **SensorThings.** The [OGC SensorThings API](https://www.ogc.org/standards/sensorthings) is [an open standard](thing:sensorthings-api) for reading observations and metadata from sensors of any make over the web. In that model a Thing has Datastreams. Each Datastream contains Observations from a Sensor measuring one ObservedProperty. If all three devices supported it, I could have used the same code to retrieve the observations from each.

[^17]: **Opening the Landsat archive.** Landsat is a series of satellites that has photographed the planet's land since 1972. NASA builds and launches them and the USGS runs them and keeps the data. When Landsat 7 went up in 1999, the USGS [set the price at $600 a scene](https://science.nasa.gov/?p=1160674). Under an earlier attempt at commercialization it had [gone as high as $6,000](https://science.nasa.gov/mission/landsat/open-data/). The USGS [reports the download figures](https://www.usgs.gov/programs/national-land-imaging-program/nli-fees-and-landsat-data-products) and estimates that charging again would cost more than giving the data away.

[^18]: **USGS codes.** Sensors drift, ice jams skew stage readings, biofouling blinds turbidity probes, and rating curves (the fitted relationship between a river's height and its flow) shift after floods. The USGS marks this with [status codes](https://help.waterdata.usgs.gov/codes-and-parameters/instantaneous-and-daily-value-status-codes) like `Eqp` for an equipment malfunction, `Ice` for ice and `Bkw` for backwater, and [qualification codes](https://help.waterdata.usgs.gov/codes-and-parameters/instantaneous-value-qualification-code-uv_rmk_cd) like `e` for a value that was edited or estimated, `P` for provisional and `A` for approved.

[^19]: **Tiers and quality bands.** Landsat 8 scenes are [available four to six hours](https://www.usgs.gov/landsat-missions/landsat-collection-2) after they're taken, in the Real-Time tier. After reprocessing they move to Tier 1, which is good enough to compare through time, or Tier 2, which isn't. The [quality band](https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands) is called `QA_PIXEL`, and it packs flags for cloud, cloud shadow, snow and water into one number per pixel. Most analyses start by using it to throw pixels out, which is called cloud masking. You can still go back to the original scene and look at the pixels you excluded.

[^20]: **Data standards.** The [Water Quality Portal](https://www.epa.gov/waterdata/water-quality-portal-modernization-quick-reference-guide), run by the EPA, the USGS and the National Water Quality Monitoring Council, takes results from more than 1,700 providers and serves them in [one common format](thing:water-quality-portal). The [Internet of Water](https://internetofwater.org/) is a [coalition](thing:internet-of-water) working on how public water data in the U.S. is shared and connected. The [FAIR principles](https://pmc.ncbi.nlm.nih.gov/articles/PMC4792175/), published in 2016, ask that research data be [findable, accessible, interoperable and reusable](thing:fair-principles), without specifying a particular format. The SensorThings API, from an earlier note, covers sensors of any kind.

    The one that fits a nursery best is from health care. [FHIR](https://hl7.org/fhir/observation.html), pronounced "fire," is [the standard for exchanging health records](thing:fhir). An observation in FHIR needs a status, such as preliminary or final. It can also name the device and give a reason for a missing value. That last field would be particularly useful here. We'd want to distinguish a camera that was turned off from one whose video we can't retrieve.

[^21]: **How the readings are modeled.** Until now this graph only held people's observations and opinions. Sensor readings are a new kind of record, and these are the first eight. They use two W3C ontologies, [SOSA/SSN](thing:sosa-ssn) for sensors and what they observe, and [PROV-O](thing:prov-o) for where a value came from. Each reading is a `sosa:Observation`. It identifies the feature of interest (the baby), the observed property (for example, bassinet occupancy) and, where applicable, the sensor, result and time. SOSA's core terms don't cover data quality, so the qualifier codes and the approval status are this site's own, listed on [the vocabulary page](page:vocab). The site already had something called an Observation, meaning a person's report, so the two are kept apart.

    I've used the baby as the feature of interest throughout, though there's a reasonable case for treating bassinet occupancy as a fact about the bassinet.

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

[^23]: **The queries, in SPARQL.** These run as written against the live graph. The first returns readings with qualifier codes, including the one we rejected.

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
