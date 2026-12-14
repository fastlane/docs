<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/add_git_tag.rb
-->

# add_git_tag


This will add an annotated git tag to the current branch




> This will automatically tag your build with the following format: `<grouping>/<lane>/<prefix><build_number><postfix>`, where:

>- `grouping` is just to keep your tags organised under one 'folder', defaults to 'builds'
- `lane` is the name of the current fastlane lane, if chosen to be included via 'includes_lane' option, which defaults to 'true'
- `prefix` is anything you want to stick in front of the version number, e.g. 'v'
- `postfix` is anything you want to stick at the end of the version number, e.g. '-RC1'
- `build_number` is the build number, which defaults to the value emitted by the `increment_build_number` action
>
For example, for build 1234 in the 'appstore' lane, it will tag the commit with `builds/appstore/1234`.


add_git_tag ||
---|---
Supported platforms | ios, android, mac
Author | @lmirosevic, @maschall



## Examples {#examples}

```ruby
add_git_tag # simple tag with default values
```

```ruby
add_git_tag(
  grouping: "fastlane-builds",
  includes_lane: true,
  prefix: "v",
  postfix: "-RC1",
  build_number: 123
)
```

```ruby
# Alternatively, you can specify your own tag. Note that if you do specify a tag, all other arguments are ignored.
add_git_tag(
  tag: "my_custom_tag"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `tag` | Define your own tag text. This will replace all other parameters | FL_<wbr>GIT_<wbr>TAG_<wbr>TAG | 
  `grouping` | Is used to keep your tags organised under one 'folder' | FL_<wbr>GIT_<wbr>TAG_<wbr>GROUPING | `builds`
  `includes_lane` | Whether the current lane should be included in the tag and message composition, e.g. '<grouping>/<lane>/<prefix><build_number><postfix>' | FL_<wbr>GIT_<wbr>TAG_<wbr>INCLUDES_<wbr>LANE | `true`
  `prefix` | Anything you want to put in front of the version number (e.g. 'v') | FL_<wbr>GIT_<wbr>TAG_<wbr>PREFIX | `''`
  `postfix` | Anything you want to put at the end of the version number (e.g. '-RC1') | FL_<wbr>GIT_<wbr>TAG_<wbr>POSTFIX | `''`
  `build_number` | The build number. Defaults to the result of increment_build_number if you're using it | FL_<wbr>GIT_<wbr>TAG_<wbr>BUILD_<wbr>NUMBER | [*](#parameters-legend-dynamic)
  `message` | The tag message. Defaults to the tag's name | FL_<wbr>GIT_<wbr>TAG_<wbr>MESSAGE | [*](#parameters-legend-dynamic)
  `commit` | The commit or object where the tag will be set. Defaults to the current HEAD | FL_<wbr>GIT_<wbr>TAG_<wbr>COMMIT | [*](#parameters-legend-dynamic)
  `force` | Force adding the tag | FL_<wbr>GIT_<wbr>TAG_<wbr>FORCE | `false`
  `sign` | Make a GPG-signed tag, using the default e-mail address's key | FL_<wbr>GIT_<wbr>TAG_<wbr>SIGN | `false`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action add_git_tag
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run add_git_tag
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run add_git_tag parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/add_git_tag.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
