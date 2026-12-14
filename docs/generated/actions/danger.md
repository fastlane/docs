<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/danger.rb
-->

# danger


Runs `danger` for the project




> Formalize your Pull Request etiquette.<br>More information: [https://github.com/danger/danger](https://github.com/danger/danger).


danger ||
---|---
Supported platforms | ios, android, mac
Author | @KrauseFx



## Examples {#examples}

```ruby
danger
```

```ruby
danger(
  danger_id: "unit-tests",
  dangerfile: "tests/MyOtherDangerFile",
  github_api_token: ENV["GITHUB_API_TOKEN"],
  verbose: true
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `use_bundle_exec` | Use bundle exec when there is a Gemfile presented | FL_<wbr>DANGER_<wbr>USE_<wbr>BUNDLE_<wbr>EXEC | `true`
  `verbose` | Show more debugging information | FL_<wbr>DANGER_<wbr>VERBOSE | `false`
  `danger_id` | The identifier of this Danger instance | FL_<wbr>DANGER_<wbr>ID | 
  `dangerfile` | The location of your Dangerfile | FL_<wbr>DANGER_<wbr>DANGERFILE | 
  `github_api_token` | GitHub API token for danger | FL_<wbr>DANGER_<wbr>GITHUB_<wbr>API_<wbr>TOKEN | 
  `github_enterprise_host` | GitHub host URL for GitHub Enterprise | FL_<wbr>DANGER_<wbr>GITHUB_<wbr>ENTERPRISE_<wbr>HOST | 
  `github_enterprise_api_base_url` | GitHub API base URL for GitHub Enterprise | FL_<wbr>DANGER_<wbr>GITHUB_<wbr>ENTERPRISE_<wbr>API_<wbr>BASE_<wbr>URL | 
  `fail_on_errors` | Should always fail the build process, defaults to false | FL_<wbr>DANGER_<wbr>FAIL_<wbr>ON_<wbr>ERRORS | `false`
  `new_comment` | Makes Danger post a new comment instead of editing its previous one | FL_<wbr>DANGER_<wbr>NEW_<wbr>COMMENT | `false`
  `remove_previous_comments` | Makes Danger remove all previous comment and create a new one in the end of the list | FL_<wbr>DANGER_<wbr>REMOVE_<wbr>PREVIOUS_<wbr>COMMENT | `false`
  `base` | A branch/tag/commit to use as the base of the diff. [master\|dev\|stable] | FL_<wbr>DANGER_<wbr>BASE | 
  `head` | A branch/tag/commit to use as the head. [master\|dev\|stable] | FL_<wbr>DANGER_<wbr>HEAD | 
  `pr` | Run danger on a specific pull request. e.g. "https://github.com/danger/danger/pull/518" | FL_<wbr>DANGER_<wbr>PR | 
  `fail_if_no_pr` | Fail Danger execution if no PR is found | FL_<wbr>DANGER_<wbr>FAIL_<wbr>IF_<wbr>NO_<wbr>PR | `false`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action danger
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run danger
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run danger parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/danger.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
