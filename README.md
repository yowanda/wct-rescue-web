# WCT EIP-7702 Rescue Builder

1. Deploy `contracts/WCTRescueDelegate.sol` di OP Mainnet dengan alamat sponsor sebagai constructor argument.
2. Push repo ke GitHub lalu aktifkan **GitHub Pages** (`Source: GitHub Actions`).
3. Gunakan UI untuk membuat `withdrawCalldata` dan payload; jalankan `scripts/rescue-7702.ts` secara lokal (bukan di browser publik).
4. Setelah selesai, revoke delegasi EIP-7702 kembali ke `0x0000000000000000000000000000000000000000`.
