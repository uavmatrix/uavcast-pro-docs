# Publish a plugin

> How to list a MavCraft GCS plugin in the open plugin registry: the listing.json format and its rules, the pull request, what the Check workflow verifies, which listings merge by themselves (packs) and which need a maintainer, how full-access plugins are built from source and hashed, how Publish signs index.json, and how to update or delist a plugin.

Community plugins are listed in the open registry, [uavmatrix/mavcraft-plugins](https://github.com/uavmatrix/mavcraft-plugins), by pull request. The code stays in your own repository. The registry holds only a small file that points at a commit of your code. A workflow builds the package from that commit, a pack merges by itself when the checks pass, a maintainer reviews everything else, and a signed list tells MavCraft what is available.

Nothing installs by itself. Pilots install and update plugins, and an update waits until every drone is disarmed.

## Before you open a pull request

1. Put the plugin in a **public GitHub repository**. It can be the repository root or a folder inside it.
2. Run `mavcraft-plugin check <folder>` and try the plugin in MavCraft, as described in [Test locally](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/testing/).
3. Commit and push, then copy the **full 40-character commit SHA**, with `git rev-parse HEAD`. Branches and tags are not accepted, so what was reviewed is what ships. A tag such as `v1.0.0` is good practice, but the commit is what counts.

## The listing file

Fork the registry, then add `plugins/<your plugin id>/listing.json`. The folder name must be the `id` from your `plugin.toml`.

```json
{
  "section": "community",
  "reviewed": false,
  "source": {
    "repo": "acme/wind-board",
    "path": ".",
    "commit": "0123456789abcdef0123456789abcdef01234567"
  }
}
```

| Key | Rule |
| --- | --- |
| `section` | `"community"` for every plugin that is not UAVmatrix's own. `"official"` is only for UAVmatrix's plugins. |
| `reviewed` | `false` in your pull request. A maintainer sets it to `true` after reading the code. A full-access plugin is listed only with `true`. |
| `source.repo` | `owner/name` on GitHub. Letters, digits, dots, hyphens and underscores only. |
| `source.path` | The folder in that repository that holds `plugin.toml`. Use `"."` for the root. It may not contain `..`. |
| `source.commit` | The full 40-character commit SHA, in lower case. |

No other keys are allowed. A file with a key the registry does not know fails the check.

## The pull request

Open a pull request with one plugin per pull request. It may change only that plugin's `listing.json`. The pull request is the place to say what the plugin does, which permissions it uses and why, and which domains it contacts. The maintainers read it together with the code.

## What the Check workflow verifies

The **Check** workflow runs on every pull request. It has no secrets, and it runs the same steps that Publish runs later:

| Step | What it checks |
| --- | --- |
| Listings and pull request rules | Every `listing.json` is well formed, and the folder name is a plugin id. |
| Example plugin tests | `node --test examples/*/*.test.js` passes. |
| Template and examples | Each folder under `templates/` and `examples/` passes `mavcraft-plugin check`. The full-access example is skipped, because its programs aren't committed. |
| Build full-access programs | Each full-access plugin not yet published at its version is built from source, one plugin and one kind of computer per job. See [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/#full-access-plugins). |
| Build every listed plugin | Each plugin is fetched at its pinned commit, checked with `mavcraft-plugin check`, packed with `mavcraft-plugin pack`, and added to a test list with the SHA-256 of every file. |
| Review | Says whether the pull request merges by itself or needs a maintainer, and why. |

The pull request rules apply to anyone who is not a maintainer:

- You may add or change only community listings, and only with `"reviewed": false`.
- You may not change an official listing, `blocked.json`, anything under `scripts/` or `.github/`, or another plugin's folder.
- Setting `"reviewed": true` yourself is refused.
- A new commit on a plugin that was reviewed needs a new review, so the pull request must set `"reviewed": false` again.
- Only one plugin per pull request.

If a check fails, the log names the file and the rule. Fix it in your repository or in the listing, and push again.

## Review

**Packs merge by themselves.** A pull request that only adds or updates one community **pack** listing is merged by the **Auto-merge packs** workflow as soon as Check is green on its newest commit. A pack is data that MavCraft uses itself, and Check reads every file in it. It shows in MavCraft within the hour.

**Everything else waits for a maintainer**, who reads the code at the pinned commit before merging:

| What | Why |
| --- | --- |
| UI plugins, drivers, full-access plugins | They are code. |
| An update that adds a permission | The pilot is asked again, and so is a maintainer. |
| `flight.command` | It can fly the drone. Link a recording or log of a simulator test in the pull request. |
| `device.port` | A driver writes to a device on the pilot's computer. The reviewer checks that the `.wasm` comes from the source next to it. |
| `ui.replace` | It stands in for a built-in view. It must stay readable and honest about what it is. |
| `system.full` | Full access to the pilot's computer. See [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/#full-access-plugins). |
| `vehicle.scripts`, even in a pack | A Lua script on the flight controller can do anything the autopilot can. |
| Official listings, removing a listing | Maintainers only. |

Expect questions about:

- **Permissions.** Each one must be used, and the store text must say why. The `[net]` domains must be the services the plugin needs and nothing broader.
- **Behaviour in flight.** No nagging pop-ups, no heavy work on every frame, and sensible behaviour with no drone, no GPS and no network. Commands and service pages stay quiet until asked, and proposals explain themselves in their note.
- **Data.** What leaves the computer, to whom, and whether the description says so. No tracking without the pilot's clear consent.
- **Licence.** The licence in `plugin.toml` matches the repository, and any data or icons you ship may be redistributed.
- **Honesty.** The name, description and icon say what the plugin does, and do not pose as UAVmatrix or another author. A theme or a replaced view must not hide or imitate MavCraft's warnings.

`reviewed: true` means a maintainer has read that version's code. It is not a promise that the plugin is safe to fly with. Community plugins always show a warning that the pilot must tick before installing. Because the pull request rules refuse `"reviewed": true` from outside the maintainers, a maintainer merges your listing with `false` and sets `true` in a pull request of their own.

## Full-access plugins

A full-access plugin runs its own program with the pilot's full rights, so the registry is strict about it:

1. **Open source.** `source` in `plugin.toml` is required, the repository must be public, and the licence must be an open-source one (not `LicenseRef-…`, `UNLICENSED` or proprietary).

2. **Built from source by the registry.** Never commit the programs; put `bin/` in `.gitignore`. A commit that has a file at a program's path is refused. Your folder needs a `build.sh` that takes a target and writes the program to the path `[native] program` names for it:

   ```sh
   ./build.sh x86_64-unknown-linux-gnu    # writes bin/linux-x64/helper
   ./build.sh aarch64-apple-darwin        # writes bin/mac-arm64/helper
   ```

   The registry runs it once per target on a computer of that kind, in bash, with Rust stable and Node 22:

   | Runner | Targets |
   | --- | --- |
   | `ubuntu-latest` | `x86_64-unknown-linux-gnu` |
   | `ubuntu-24.04-arm` | `aarch64-unknown-linux-gnu` |
   | `windows-latest` (Git Bash) | `x86_64-pc-windows-msvc`, `aarch64-pc-windows-msvc` |
   | `macos-latest` | `aarch64-apple-darwin`, `x86_64-apple-darwin` |

   Each build runs in a job of its own, with no secrets and a read-only token. Commit a lock file so the dependencies built are the ones reviewed.

3. **Reviewed.** Publish leaves an unreviewed full-access plugin out of the list, and MavCraft refuses to install one that isn't reviewed. The review refuses a program that commands vehicles any other way than through the host API's `flight.*` calls.

4. **Hashed and signed.** The SHA-256 of every file goes into the plugin's entry in the signed list (`package.files`). MavCraft checks every file after unpacking, and the program again before each start.

A published version is never rebuilt, because a program can't be rebuilt to the same bytes. Publish keeps the published package as it is. To change anything, raise `version`.

## What Publish does

When a pull request merges to `main`, the **Publish** workflow runs. It has the registry's signing key as a secret.

1. **Build.** Full-access programs are built from source first, in jobs with no secrets. Then `scripts/build-index.mjs` builds every listed plugin, as the Check workflow does, and records the SHA-256 of every file. A plugin whose version and package did not change keeps its earlier publication date and commit. A full-access plugin already published at its version is kept as it is.
2. **Upload packages.** `scripts/upload-packages.mjs` makes one GitHub release for each plugin version, tagged `<id>-v<version>`, with the package as an asset named `<id>-<version>.mcplugin`. Each release notes the package's SHA-256. A version that already has a release must have the same bytes. If it does not, the upload fails, and the author must raise `version`.
3. **Sign.** `mavcraft-plugin sign dist/index.json` signs the exact bytes of the list with Ed25519. The workflow then checks the signature with `mavcraft-plugin verify`.
4. **Publish the list.** `index.json` and `index.json.sig` replace the assets of the release tagged `index`.

The public key that the signature needs is printed in each Publish log. MavCraft accepts only the keys in `registry::KEYS` in its source code.

## The signed list

MavCraft reads `index.json` and `index.json.sig` from the `index` release. It checks the signature before it reads the list. A list that no known key verifies is refused, and MavCraft keeps its last good copy.

`index.json` has this shape (abridged; the manifest holds the whole `plugin.toml` as JSON):

```json
{
  "format": 1,
  "generated": "2026-01-01T00:00:00Z",
  "plugins": [
    {
      "section": "community",
      "reviewed": false,
      "manifest": { "id": "com.acme.wind-board", "version": "1.2.0", "permissions": ["telemetry.read", "gadget", "net", "storage", "notify"] },
      "package": {
        "url": "https://github.com/uavmatrix/mavcraft-plugins/releases/download/com.acme.wind-board-v1.2.0/com.acme.wind-board-1.2.0.mcplugin",
        "sha256": "<64 hex characters>",
        "size": 48213,
        "files": { "plugin.toml": "<64 hex characters>", "index.html": "<64 hex characters>" }
      },
      "commit": "0123456789abcdef0123456789abcdef01234567",
      "published": "2026-01-01T00:00:00Z"
    }
  ],
  "blocked": []
}
```

Each entry carries the manifest, so MavCraft can show the permissions before anyone installs. When MavCraft downloads a package, it checks the size and the SHA-256 against the signed entry. It refuses the package if either differs. `files` maps each path in the package to its SHA-256, so the signature covers every file: after unpacking, nothing may be missing, changed or extra. A full-access plugin can't be installed without `files`. After unpacking, it also compares the whole `plugin.toml` inside with the entry, `[net]` domains and gadgets included, and refuses the package if they differ.

An entry whose manifest this MavCraft version cannot accept, for example one that needs a newer permission, is left out of the list for that version. The rest of the list still works.

## Updating a plugin

1. Raise `version` in your `plugin.toml`, using a new semantic version, and commit.
2. Open a pull request that changes `source.commit` in your `listing.json` to the new commit, and sets `"reviewed": false`. A pack update that adds no permission merges by itself.

A published version never changes. If the package for an existing version would differ, Publish fails, and you need a new version number. When an update adds a permission, the pilot is asked again before it is installed.

## Delisting and blocking

- To remove your plugin from the store, open a pull request that deletes its folder under `plugins/`. Installed copies keep working, but they get no more updates.
- Maintainers add a plugin id to `blocked.json` when a plugin proves harmful. MavCraft then turns it off, and it cannot be turned on again. A plugin that can fly is stopped at once. Other plugins stop at the next disarm.

## Related

- [plugin.toml](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/manifest/): the manifest that the registry builds.
- [Test locally](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/testing/): the checks to run before you open a pull request.
- [Plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/): how pilots see listings, labels and blocked plugins.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/
