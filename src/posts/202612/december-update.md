---
title: "December Update"
date: 2026-12-29
excerpt: "'The greatest shortcoming of the human race is our inability to understand the exponential function.' — Albert A. Bartlett"
tags: ["update","ramble","moo","moocat","moocata","digital-engineering","bim","ifc","ai","claude"]
author: "jwm"
---

## Ramble

Something small came in with the spring, too small to see, and did the only thing it knew how to do: it split in two, and then in two again. The days stretched out, the jacarandas came and went, and the tissues stayed on the desk while one cold packed its bags and another arrived before the door had properly shut. Somewhere in there the lights went up on the verandas, the table filled with voices that had come a long way, and a seat was kept warm for the one still blowing their nose. Then the calendar ran out of pages, and the old year closed its book and left without looking back. But doubling isn't only for germs: one good day can make two, and two can make four, and the new year arrives the way everything does, as a single cell, small and quiet and full of what it might become.

## Update

The year has got away from me. It is the end of December already. Two things are worth talking about here since the last post: a new MOO client, and the next graphics article.

## Moocat and MooCaTa

When I was at university, one of the first year subjects was titled "The Online Society" and it orbited around an instance of [LambdaMOO](https://en.wikipedia.org/wiki/LambdaMOO) called HippoCampus (Hippo). A [MOO](https://en.wikipedia.org/wiki/MOO) is one of the old text-based virtual worlds where everything, including the world itself, is programmed from the inside. In 2000, Hippo had been running for many years and it was a central social node for all students doing computer science or software engineering. This enabled the newbies to network with the 4th years and even the graduates who still connected and it ensured another 100 players were added to the network each year. Sadly, time moves on and the academic staff responsible for the programming had no idea how important this kind of social networking was (even though [Facebook](https://en.wikipedia.org/wiki/Facebook) was already taking off) and basically threw it in the bin in 2005 or 2006. 

I had not really looked at [LambdaMOO](/moo?world=Lambda&login=co%20guest) or this infrastructure for 20 years. 

[Moocat](/moo?world=MooCaTa&login=co%20guest) is a new, modern client for MOOs. It started as a way to stop editing MOO code one line at a time and grew from there. It runs here on [cata.co](/moo?world=MooCaTa&login=co%20guest) and as a desktop app built with [tinyjs](https://tinyjs.app/), and the code is on GitHub at [jwmarsden/moocat](https://github.com/jwmarsden/moocat).

Features include:

1. **Local editing.** `@edit` a verb and it opens in a tab beside the session with MOO syntax highlighting. Ctrl+S sends it back, and any errors are marked in the gutter. It speaks both local-editing protocols, MCP 2.1 and the older MCP 1.0.
1. **Objects and properties.** Object numbers in the output become links. Clicking one opens the object in its own tab, with its parents, properties and verbs. Properties open in an editor that knows their type and only saves if nobody changed the value in the meantime.
1. **Sessions.** Several MOOs, or the same one twice, can be open at once in tabs, and a dropped connection can be picked straight back up.
1. **Colour.** ANSI colours, bold, italic, strikethrough and even the bell.
1. **SMud graphics.** On worlds that send pictures, each one opens in its own window, so the old puzzles and games on [Rupert](/moo?world=Rupert&login=co%20guest) (`rupert.twyst.org`, port 9040) play again.

MooCaTa is an instance of [ToastStunt](https://github.com/lisdude/toaststunt) running in my infrastructure that I am using as a connectable MOO. It is built from my [ToastStunt Docker images](https://github.com/jwmarsden/ToastStunt-Server-Docker), and you can [connect to it as a guest](/moo?world=MooCaTa&login=co%20guest) from Moocat, or with any MOO client at `moo.cata.co`, port 19512 (TLS).

## Silhouette Projection

The third article in the graphics series is up: [Silhouette Projection](/articles/graphics/model-silhouette-projection). [Back-face culling](/articles/graphics/backface-culling) and [Occlusion culling](/articles/graphics/occlusion-culling) worked out *which* faces of a model the viewer can see. This one works out *how much* of each face is seen. It flattens the visible faces onto a plane, clips each one by the faces in front of it, merges what is left into polygons with holes, and writes the result out as [GeoJSON](https://geojson.org/) that a GIS can load.

![A teapot projected down its view vector onto its silhouette](/images/silhouette-projection.png)

It has the same interactive scenes as the earlier articles so you will get the idea. I am now extensively using the code behind this series in my professional work. 
