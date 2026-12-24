<!-- yowanda-polish:start -->
<div align="center">

# 🛡️ WCT EIP-7702 Rescue Builder

### Experimental EIP-7702 rescue payload builder for a compromised Optimism staking wallet. Local use only; never enter private keys into a website.

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=17&duration=2800&pause=900&color=2F81F7&center=true&vCenter=true&width=720&lines=Experimental+EIP-7702+rescue+payload+builder+for+a+compromised+Optimism%E2%80%A6;Security+Tooling+%C2%B7+TypeScript;Built+by+%40yowanda" alt="Project typing banner" />

<br/>

![Stack: TypeScript](https://img.shields.io/badge/Stack-TypeScript-2f81f7?style=for-the-badge&logo=typescript&logoColor=white) ![Type: Security Tooling](https://img.shields.io/badge/Type-Security%20Tooling-24292f?style=for-the-badge) [![Stars](https://img.shields.io/github/stars/yowanda/wct-rescue-web?style=for-the-badge&color=2f81f7)](https://github.com/yowanda/wct-rescue-web/stargazers) [![Last commit](https://img.shields.io/github/last-commit/yowanda/wct-rescue-web?style=for-the-badge&color=2f81f7)](https://github.com/yowanda/wct-rescue-web/commits) [![Live demo](https://img.shields.io/badge/Live-Demo-2f81f7?style=for-the-badge&logo=githubpages&logoColor=white)](https://yowanda.github.io/wct-rescue-web/)

</div>

---

## ✨ At a glance

| | |
|---|---|
| **Project** | `wct-rescue-web` |
| **Category** | 🛡️ Security Tooling |
| **Primary stack** | TypeScript |
| **Visibility** | Public |
| **Link** | [Open link](https://yowanda.github.io/wct-rescue-web/) |

<details>
<summary><b>About this repository</b></summary>

Part of [@yowanda](https://github.com/yowanda)'s security tooling portfolio. The original project documentation is preserved below.

</details>

> [!WARNING]
> Never enter a private key or seed phrase into a website. Review the source, run sensitive steps locally, and verify every transaction before signing.

---

<!-- yowanda-polish:end -->
1. Deploy `contracts/WCTRescueDelegate.sol` di OP Mainnet dengan alamat sponsor sebagai constructor argument.
2. Push repo ke GitHub lalu aktifkan **GitHub Pages** (`Source: GitHub Actions`).
3. Gunakan UI untuk membuat `withdrawCalldata` dan payload; jalankan `scripts/rescue-7702.ts` secara lokal (bukan di browser publik).
4. Setelah selesai, revoke delegasi EIP-7702 kembali ke `0x0000000000000000000000000000000000000000`.

---

<div align="center">

Built and maintained by [@yowanda](https://github.com/yowanda) · [Back to top](#readme)

<img src="https://capsule-render.vercel.app/api?type=waving&color=2f81f7&height=70&section=footer" alt="" />

</div>
