<div align="center">

# ⚔️ n8n-nodes-clashofclans

**Pull Clash of Clans player and clan data straight into your n8n workflows.**

[![npm version](https://img.shields.io/npm/v/n8n-nodes-clashofclans?style=for-the-badge&color=f5a623)](https://www.npmjs.com/package/n8n-nodes-clashofclans)
[![npm downloads](https://img.shields.io/npm/dm/n8n-nodes-clashofclans?style=for-the-badge&color=ea4b71)](https://www.npmjs.com/package/n8n-nodes-clashofclans)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![Maintained](https://img.shields.io/badge/maintained-actively-brightgreen?style=for-the-badge)](https://github.com/YOUR_USERNAME/n8n-nodes-clashofclans/commits/main)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-ff69b4?style=for-the-badge)](https://github.com/YOUR_USERNAME/n8n-nodes-clashofclans/pulls)
[![n8n community node](https://img.shields.io/badge/n8n-community%20node-ff6d5a?style=for-the-badge&logo=n8n&logoColor=white)](https://docs.n8n.io/integrations/#community-nodes)

</div>

---

Track your clan, watch your rivals, and build Discord bots, dashboards or war-log archives without writing a single API call by hand.

This node wraps the official [Clash of Clans API](https://developer.clashofclans.com) so you can fetch live player and clan data inside [n8n](https://n8n.io/), a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

**Jump to:** [Installation](#installation) · [Operations](#operations) · [Getting your API key](#getting-your-api-key) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources) · [Version history](#version-history)

---

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/), then search for:

```
n8n-nodes-clashofclans
```

## Operations

Pick a **Resource**, then enter a **Tag**.

| Resource | What you get |
| --- | --- |
| **Player** | Profile, town hall level, trophies, heroes, troops, spells, achievements |
| **Clan** | Clan info, member list, war stats, location, badge and more |

Tags are the ones you see in-game, like `#2PP0JCCL`.

## Getting your API key

Supercell doesn't hand out keys inside the game, so you'll make one on their developer portal. It takes about two minutes.

1. Go to **[developer.clashofclans.com](https://developer.clashofclans.com)** and sign in (or create a free account).
2. Click your name in the top right, then **My Account**.
3. Hit **Create New Key**.
4. Fill in the form:
   - **Key Name**: anything you like, e.g. `n8n`
   - **Description**: e.g. `n8n workflow automation`
   - **Allowed IP Addresses**: the public IP of the machine running n8n (see the note below)
5. Click **Create Key**, then open it and copy the long **Token**.
6. In n8n, go to **Credentials → New**, search for **Clash of Clans API**, and paste the token in.

> **Heads up: keys are locked to an IP address.** If you get a `403 accessDenied` error, your key's allowed IP doesn't match where n8n is actually making requests from. Home connections change IPs now and then, and Docker or cloud hosts may use a different outbound IP than you'd expect. Check yours at [ifconfig.me](https://ifconfig.me) and update the key if it changed. You can add several IPs to one key, or make a separate key for each environment.

Never commit your token to Git or share it publicly.

## Compatibility

Requires **n8n 2.46.1 or later**. Developed and tested against that version using the official n8n Docker image.

## Usage

A few things people build with this:

- **Clan watcher**: run a schedule trigger every hour, fetch your clan, and post to Discord or Telegram when someone joins or leaves.
- **Player tracker**: log trophies and town hall level to Google Sheets or Airtable to chart progress over time.
- **Rival scouting**: pull the member list of another clan and rank their players.

Tips:

- Everything comes back as plain JSON, so you can use it anywhere in n8n: IF nodes, Code nodes, Sheets, HTTP, whatever.
- Looping over many players? Add a short **Wait** node between calls to stay friendly with Supercell's rate limits.
- A `404 notFound` almost always means a typo in the tag.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [Clash of Clans API documentation](https://developer.clashofclans.com/#/documentation)
- [Report a bug or request a feature](https://github.com/YOUR_USERNAME/n8n-nodes-clashofclans/issues)

## Contributing

PRs and ideas are very welcome. Fork the repo, make your change, and open a pull request. If you're adding a new resource or operation, mention it in the version history below.

## Version history

| Version | Notes |
| --- | --- |
| **0.1.0** | Initial release with Player and Clan resources. |

---

<sub>This is unofficial fan-made content and isn't affiliated with or endorsed by Supercell. Clash of Clans is a trademark of Supercell.</sub>