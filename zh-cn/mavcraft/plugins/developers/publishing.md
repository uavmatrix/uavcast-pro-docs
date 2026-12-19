# Publish a plugin

> How to list a MavCraft GCS plugin in the open plugin registry: the listing.json format and its rules, the pull request, what the Check workflow verifies, how Publish builds, signs and uploads the signed index.json and the release packages, and how to update or delist a plugin.

Community plugins are listed in the open registry, [uavmatrix/mavcraft-plugins](https://github.com/uavmatrix/mavcraft-plugins), by pull request. The code stays in your own repository. The registry holds only a small file that points at a commit of your code. A maintainer reviews it, a workflow builds the package from that commit, and a signed list tells MavCraft what is available.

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
| `reviewed` | `false` in your pull request. A maintainer sets it to `true` after reading the code. |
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
| Template and examples | Each folder under `templates/` and `examples/` passes `mavcraft-plugin check`. |
| Build every listed plugin | Each plugin is fetched at its pinned commit, checked with `mavcraft-plugin check`, packed with `mavcraft-plugin pack`, and added to a test list. |

The pull request rules apply to anyone who is not a maintainer:

- You may add or change only community listings, and only with `"reviewed": false`.
- You may not change an official listing, `blocked.json`, anything under `scripts/` or `.github/`, or another plugin's folder.
- Setting `"reviewed": true` yourself is refused.
- A new commit on a plugin that was reviewed needs a new review, so the pull request must set `"reviewed": false` again.
- Only one plugin per pull request.

If a check fails, the log names the file and the rule. Fix it in your repository or in the listing, and push again.

## Review

A maintainer reads the code at the pinned commit before merging. Expect questions about:

- **Permissions.** Each one must be used, and the store text must say why. The `[net]` domains must be the services the plugin needs and nothing broader.
- **Behaviour in flight.** No nagging pop-ups, no heavy work on every frame, and sensible behaviour with no drone, no GPS and no network.
- **Data.** What leaves the computer, to whom, and whether the description says so. No tracking without the pilot's clear consent.
- **Licence.** The licence in `plugin.toml` matches the repository, and any data or icons you ship may be redistributed.
- **Honesty.** The name, description and icon say what the plugin does, and do not pose as UAVmatrix or another author.

`reviewed: true` means a maintainer has read that version's code. It is not a promise that the plugin is safe to fly with. Community plugins always show a warning that the pilot must tick before installing.

The `flight.command` permission is not open to UI plugins yet, so a community plugin should not request it. See [Permissions](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/).

## What Publish does

When a pull request merges to `main`, the **Publish** workflow runs. It has the registry's signing key as a secret.

1. **Build.** `scripts/build-index.mjs` builds every listed plugin, as the Check workflow does. A plugin whose version and package did not change keeps its earlier publication date and commit.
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
        "size": 48213
      },
      "commit": "0123456789abcdef0123456789abcdef01234567",
      "published": "2026-01-01T00:00:00Z"
    }
  ],
  "blocked": []
}
```

Each entry carries the manifest, so MavCraft can show the permissions before anyone installs. When MavCraft downloads a package, it checks the size and the SHA-256 against the signed entry. It refuses the package if either differs. After unpacking, it also compares the whole `plugin.toml` inside with the entry, `[net]` domains and gadgets included, and refuses the package if they differ.

An entry whose manifest this MavCraft version cannot accept, for example one that needs a newer permission, is left out of the list for that version. The rest of the list still works.

## Updating a plugin

1. Raise `version` in your `plugin.toml`, using a new semantic version, and commit.
2. Open a pull request that changes `source.commit` in your `listing.json` to the new commit, and sets `"reviewed": false`.

A published version never changes. If the package for an existing version would differ, Publish fails, and you need a new version number. When an update adds a permission, the pilot is asked again before it is installed.

## Delisting and blocking

- To remove your plugin from the store, open a pull request that deletes its folder under `plugins/`. Installed copies keep working, but they get no more updates.
- Maintainers add a plugin id to `blocked.json` when a plugin proves harmful. MavCraft then turns it off, and it cannot be turned on again. A plugin that can fly is stopped at once. Other plugins stop at the next disarm.

## Related

- [plugin.toml](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/manifest/): the manifest that the registry builds.
- [Test locally](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/testing/): the checks to run before you open a pull request.
- [Plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/): how pilots see listings, labels and blocked plugins.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/
