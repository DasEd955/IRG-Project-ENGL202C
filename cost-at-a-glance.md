---
title: "Cost at a Glance"
short_title: "Cost at a Glance"
permalink: /cost-at-a-glance/
band_note: "Reference"
description: "What each of the six resources costs, in one table."
prev_page:
  title: "Turn It Into Experience"
  url: /turn-it-into-experience/
next_page:
  title: "Glossary"
  url: /glossary/
---
<!-- DRAFT: EJ to reword -->

Forming and running your LLC costs $125 to start and $7 a year after that. Every other resource in this guide is free, with two small exceptions noted below. All amounts are in U.S. dollars.

{% assign steps = site.resources | sort: "step" %}
<table class="spec spec--costs">
  <caption><span class="caption-tag">Table 1.</span> Cost of each resource</caption>
  <thead>
    <tr>
      <th scope="col">Step</th>
      <th scope="col">Resource</th>
      <th scope="col">Cost</th>
    </tr>
  </thead>
  <tbody>
    {%- for r in steps %}
    <tr>
      <td class="spec__step">{{ r.step }}</td>
      <th scope="row"><a href="{{ r.url | relative_url }}">{{ r.short_title }}</a></th>
      <td class="spec__money">{{ r.cost_summary }}</td>
    </tr>
    {%- endfor %}
  </tbody>
</table>

## What you will pay

{% include callout.html type="cost" text="$125 once, when you file your Certificate of Organization with the Pennsylvania Department of State." %}

{% include callout.html type="deadline" text="$7 every year for the annual report, due September 30, starting the calendar year after you form your LLC." %}

{% include callout.html type="cost" text="Possible extras: small fees for some SBDC seminars and workshops, and renewing your domain after its free first year." %}

Fees can change. Check the URL on each resource page before you pay, and note the month the information was last verified.
