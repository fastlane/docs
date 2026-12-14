<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/badge.rb
-->

# badge


Automatically add a badge to your app icon




> Please use the [badge plugin](https://github.com/HazAT/fastlane-plugin-badge) instead.<br>This action will add a light/dark badge onto your app icon.<br>You can also provide your custom badge/overlay or add a shield for more customization.<br>More info: [https://github.com/HazAT/badge](https://github.com/HazAT/badge)<br>**Note**: If you want to reset the badge back to default, you can use `sh 'git checkout -- <path>/Assets.xcassets/'`.


badge ||
---|---
Supported platforms | ios, android, mac
Author | @DanielGri



## Examples {#examples}

```ruby
badge(dark: true)
```

```ruby
badge(alpha: true)
```

```ruby
badge(custom: "/Users/xxx/Desktop/badge.png")
```

```ruby
badge(shield: "Version-0.0.3-blue", no_badge: true)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `dark` | Adds a dark flavored badge on top of your icon | FL_<wbr>BADGE_<wbr>DARK | 
  `custom` | Add your custom overlay/badge image | FL_<wbr>BADGE_<wbr>CUSTOM | 
  `no_badge` | Hides the beta badge | FL_<wbr>BADGE_<wbr>NO_<wbr>BADGE | 
  `shield` | Add a shield to your app icon from shields.io | FL_<wbr>BADGE_<wbr>SHIELD | 
  `alpha` | Adds and alpha badge instead of the default beta one | FL_<wbr>BADGE_<wbr>ALPHA | 
  `path` | Sets the root path to look for AppIcons | FL_<wbr>BADGE_<wbr>PATH | `.`
  `shield_io_timeout` | Set custom duration for the timeout of the shields.io request in seconds | FL_<wbr>BADGE_<wbr>SHIELD_<wbr>IO_<wbr>TIMEOUT | 
  `glob` | Glob pattern for finding image files | FL_<wbr>BADGE_<wbr>GLOB | 
  `alpha_channel` | Keeps/adds an alpha channel to the icon (useful for android icons) | FL_<wbr>BADGE_<wbr>ALPHA_<wbr>CHANNEL | 
  `shield_gravity` | Position of shield on icon. Default: North - Choices include: NorthWest, North, NorthEast, West, Center, East, SouthWest, South, SouthEast | FL_<wbr>BADGE_<wbr>SHIELD_<wbr>GRAVITY | 
  `shield_no_resize` | Shield image will no longer be resized to aspect fill the full icon. Instead it will only be shrunk to not exceed the icon graphic | FL_<wbr>BADGE_<wbr>SHIELD_<wbr>NO_<wbr>RESIZE | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action badge
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run badge
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run badge parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/badge.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
