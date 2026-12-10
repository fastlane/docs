{!docs/includes/setup-fastlane-header.md!}

# fastlane

## Configuring fastlane

### Skip update check when launching _fastlane_

You can set the environment variable `FASTLANE_SKIP_UPDATE_CHECK` to skip the update check.

### Hide changelog information at the end of running _fastlane_

You can set the environment variable `FASTLANE_HIDE_CHANGELOG` to hide the detailed changelog information when new _fastlane_ versions are available.

### Prevent _fastlane_ from checking for related GitHub issues during an issue

You can set the environment variable `FASTLANE_HIDE_GITHUB_ISSUES` to hide the related GitHub issues suggestions when an error occurs.

### Keep smart quotes in your _fastlane_ files

_fastlane_ replaces smart quotes (such as `“` and `’`) with plain ones when it loads your `Fastfile`, `Appfile` and tool configuration files (such as `Deliverfile` or `Matchfile`), to repair files edited in TextEdit. If you use smart quotes on purpose, for example in release notes, set the environment variable `FASTLANE_SKIP_SMART_QUOTES_SANITIZE` to `1` to keep them.

### Output environment variables

- To hide timestamps in each row, set the `FASTLANE_HIDE_TIMESTAMP` environment variable to true (overruled by `--verbose`).
- To output the timezone in the timestamp, set the `FASTLANE_SHOW_TIMEZONE` environment variable to true.
- To disable output formatting, set the `FASTLANE_DISABLE_OUTPUT_FORMAT` environment variable to true.
- To disable warnings about startup time and Gemfile usage, set the `SKIP_SLOW_FASTLANE_WARNING` environment variable to true.
- To disable the plugins summary table printed at the beginning, set the `FASTLANE_HIDE_PLUGINS_TABLE` environment variable to true.
- To disable action summary table output, set the `FASTLANE_SKIP_ACTION_SUMMARY` environment variable to true.

## How fastlane works

### Priorities of parameters and options

The order in which _fastlane_ tools take their values from

1. CLI parameter (e.g. `gym --scheme Example`) or Fastfile (e.g. `gym(scheme: 'Example')`)
1. Environment variable (e.g. `GYM_SCHEME`)
1. Tool specific config file (e.g. `Gymfile` containing `scheme 'Example'`)
1. Default value (which might be taken from the `Appfile`, e.g. `app_identifier` from the `Appfile`)
1. If this value is required, you'll be asked for it (e.g. you have multiple schemes, you'll be asked for it)

### Directory behavior

_fastlane_ was designed in a way that you can run _fastlane_ from both the root directory of the project, and from the `./fastlane` sub-folder.

Take this example `Fastfile` on the path `fastlane/Fastfile`
```ruby
sh "pwd" # => "[root]/fastlane"
puts Dir.pwd # => "[root]/fastlane"

lane :something do
  sh "pwd" # => "[root]/fastlane"
  puts Dir.pwd # => "[root]/fastlane"

  my_action
end
```

The implementation of `my_action` looks like this:
```ruby
def run(params)
  puts Dir.pwd # => "[root]"
end
```

Notice how every action and every plugin's code runs in the root of the project, while all user code from the `Fastfile` runs inside the `./fastlane` directory. This is important to consider when migrating existing code from your `Fastfile` into your own action or plugin. To change the directory manually you can use standard Ruby blocks:

```ruby
Dir.chdir("..") do
  # code here runs in the parent directory
end
```

This behavior isn't great, and has been like this since the very early days of _fastlane_. As much as we'd like to change it, there is no good way to do so, without breaking thousands of production setups, so we decided to keep it as is for now.

## Passing parameters to _fastlane_ command line tools

_fastlane_ contains several command line tools, e.g. [`fastlane deliver`](../actions/deliver.md) or [`fastlane snapshot`](../actions/snapshot.md). To pass parameters to these tools, append the option names and values as you would for a normal shell command:

```shell
fastlane [tool] --[option]=[value]

fastlane deliver --skip_screenshots=true
fastlane snapshot --screenshots_path=xxxxx --schema=xxxx
```

## Reading actions and lanes as JSON

For scripts, editor plugins and agents, these commands print JSON on stdout. Everything else they print goes to stderr.

```shell
fastlane actions --json                       # a summary of every action
fastlane actions --json --platform android    # only the actions that support android
fastlane action increment_build_number --json # the details of one action
fastlane lanes --json                         # the lanes of the Fastfile
```

`fastlane actions --json` and `fastlane action <name> --json` don't read your _Fastfile_. Their output starts with `"version": 1`; within a version, fields are only ever added, never removed or changed.

`fastlane actions --json` returns `{"version": 1, "actions": {...}}`, keyed by action name. Each action has its `description`, `category`, `platforms` and `deprecated`.

`fastlane action <name> --json` adds the action's `name`, `details`, `authors`, `options`, `outputs` (each with a `name` and a `description`), `return_type` and `return_value`, and `deprecation_message` for a deprecated action. Each option has:

| Field | |
|---|---|
| `key` | the option's name |
| `description` | |
| `type` | `string`, `boolean`, `integer`, `number`, `array`, `object` or `callback`; absent when the option declares no type |
| `optional` | |
| `env_names` | the environment variables that set it |
| `short_option` | its short flag when run as a command line tool |
| `default` | absent when there is none |
| `default_is_dynamic` | `true` when the default is computed when the action runs, for example from your project; `default` is then absent |
| `sensitive` | `true` for secrets such as passwords and tokens |
| `conflicting_options` | options that can't be set together with this one |
| `deprecated`, `deprecation_message` | for a deprecated option |

Fields that don't apply are left out. Some older actions describe their options only with `key` and `description`. A plugin action that fails to describe itself appears with an `error` field instead.

Actions list the platforms they support among `ios`, `mac` and `android`. A platform your _Fastfile_ adds with `add_extra_platforms` is only checked when you pass it with `--platform`.

`fastlane lanes --json` reads your _Fastfile_ and returns its public lanes by platform, with an empty key for the lanes outside any platform:

```json
{
  "": { "test": { "description": "Runs the tests" } },
  "ios": { "beta": { "description": "Uploads a build to TestFlight" } }
}
```
