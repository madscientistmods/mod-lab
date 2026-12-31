# Mad Scientist Mod Lab
Public-facing catalog scaffold for Mad Scientist Mods. The production site will use versioned GitHub Releases for approved patch packages. The private release preview contains the Walking Party IPS review candidate; no game ROMs or saves are distributed.

## Development
The static frontend lives in public/. Serve with any static HTTP server. For the community backend, worker/api.mjs uses D1 and drizzle/0000_comments.sql. All submissions start pending and only approved posts are displayed. Never store credentials in the source. Before public launch, connect a moderator dashboard or operate the queue via an authorized database interface, and confirm the release assets and public gallery with Aaron.

## Release process
1. Build and test the mod; compare the IPS round trip against the known output.
2. Publish only a reviewed patch, installation README, checksums and changelog (no ROMs or saves).
3. Link a versioned GitHub Release from the catalog. Other projects remain marked in development.
4. Review screenshots and public release notes. Keep all private development records separate.

The private preview has the initial playable-character avatar selector. All 23 initial character choices have visual sprites: FFVI field sprites and Chrono Trigger battle screenshot crops. Further NPC and alternate costume variants can be added later.
