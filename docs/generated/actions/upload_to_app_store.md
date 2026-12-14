<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/upload_to_app_store.rb
-->

# upload_to_app_store


Upload metadata and binary to App Store Connect (via _deliver_)




<p align="center">
  <img src="/img/actions/deliver.png" width="250">
</p>

_deliver_ uploads screenshots, App Preview videos, metadata and binaries to App Store Connect. Use _deliver_ to submit your app for App Store review.

-------

<p align="center">
    <a href="#features">Features</a> &bull;
    <a href="#quick-start">Quick Start</a> &bull;
    <a href="#usage">Usage</a> &bull;
    <a href="#tips">Tips</a>
</p>

-------

<h5 align="center"><code>deliver</code> is part of <a href="https://fastlane.tools">fastlane</a>: The easiest way to automate beta deployments and releases for your iOS and Android apps.</h5>

# Features
- Upload hundreds of localized screenshots and App Preview videos completely automatically
- Upload a new ipa/pkg file to App Store Connect without Xcode from any Mac
- Maintain your app metadata locally and push changes back to App Store Connect
- Easily implement a real Continuous Deployment process using [_fastlane_](https://fastlane.tools)
- Store the configuration in git to easily deploy from **any** Mac, including your Continuous Integration server
- Get a HTML preview of the fetched metadata before uploading the app metadata and screenshots to iTC
- Automatically uses [_precheck_](/actions/precheck/) to ensure your app has the highest chances of passing app review the first time

To upload builds to TestFlight check out [_pilot_](/actions/pilot/).

# Quick Start

The guide will create all the necessary files for you, using the existing app metadata from App Store Connect.

- `cd [your_project_folder]`
- `fastlane deliver init`
- Enter your App Store Connect credentials
- Enter your app identifier
- Enjoy a good drink, while the computer does all the work for you

From now on, you can run `fastlane deliver` to deploy a new update, or just upload new app metadata and screenshots.

# Usage

Check out your local `./fastlane/metadata`, `./fastlane/screenshots`, and `./fastlane/app-previews` folders (if you don't use [_fastlane_](https://fastlane.tools) it's `./metadata` instead)

![/img/actions/deliver_metadata.png](/img/actions/deliver_metadata.png)

You'll see your metadata from App Store Connect. Feel free to store the metadata in git (not the screenshots). You can now modify it locally and push the changes back to App Store Connect.

Run `fastlane deliver` to upload the app metadata, screenshots, and App Preview videos from your local machine

```no-highlight
fastlane deliver
```

Provide the path to an `ipa` file to upload and submit your app for review:

```no-highlight
fastlane deliver --ipa "App.ipa" --submit_for_review
```

or you can specify path to `pkg` file for macOS apps:

```no-highlight
fastlane deliver --pkg "MacApp.pkg"
```

If you use [_fastlane_](https://fastlane.tools) you don't have to manually specify the path to your `ipa`/`pkg` file.

This is just a small sub-set of what you can do with _deliver_, check out the full documentation in [#more-options](#more-options)

Download existing screenshots from App Store Connect

```no-highlight
fastlane deliver download_screenshots
```

Download existing metadata from App Store Connect

```no-highlight
fastlane deliver download_metadata
```

Download existing metadata from App Store Connect and overwrite local metadata without prompting or when running without a TTY (e.g on CI server).

```no-highlight
fastlane deliver download_metadata --force
```

To get a list of available options run

```no-highlight
fastlane action deliver
```

### Use in a `Fastfile`

```ruby
deliver
```

```ruby
deliver(
  submit_for_review: true,
  force: true,
  metadata_path: "./fastlane/metadata"
)
```

## More options

<details markdown="1">
<summary>View all available options and their valid values</summary>

## Available options

All the options below can easily be added to your `Deliverfile`. The great thing: if you use _fastlane_ you can use all these options from your `Fastfile` too, for example:

```ruby
deliver(
  submit_for_review: true,
  metadata_path: "../folder"
)
```

##### app_identifier
The bundle identifier (e.g. "com.krausefx.app")

##### username
Your Apple ID email address

##### ipa

A path to a signed ipa file, which will be uploaded. If you don't provide this value, only app metadata will be uploaded. If you want to submit the app for review make sure to either use `fastlane deliver --submit_for_review` or add `submit_for_review true` to your `Deliverfile`

```ruby-skip-tests
ipa("App.ipa")
```

if you use [_fastlane_](https://fastlane.tools) the ipa file will automatically be detected.

##### pkg
A path to a signed pkg file, which will be uploaded. Submission logic of ipa applies to pkg files.
```ruby-skip-tests
pkg("MacApp.pkg")
```

##### app_version

Optional, as it is usually automatically detected. Specify the version that should be created / edited on App Store Connect:

```ruby-skip-tests
app_version("2.0")
```

##### skip_app_version_update

In the case if _deliver_ uploads your application to App Store Connect it will automatically update "Prepare for submission" app version (which could be found on App Store Connect->My Apps->App Store page)

The option allows uploading your app without updating "Prepare for submission" version.

This could be useful in the case if you are generating a lot of uploads while not submitting the latest build for Apple review.

The default value is false.

```ruby-skip-tests
skip_app_version_update(true)
```

##### submit_for_review

Add this to your `Deliverfile` to automatically submit the app for review after uploading metadata/binary. This will select the latest build.

```ruby-skip-tests
submit_for_review(true)
```

##### screenshots_path
A path to a folder containing subfolders for each language. This will automatically detect the device type based on the image resolution. Also includes  Watch Support.

![/img/actions/deliver_screenshots.png](/img/actions/deliver_screenshots.png)

##### app_previews_path
Path to the App Preview videos you want to upload. The folder must be structured with language-specific subfolders, similar to screenshots:

![/img/actions/deliver_app-previews.png](/img/actions/deliver_app-previews.png)

Up to 3 videos per locale and per device type are uploaded, then ordered by filename. Device type is inferred from the filename (case insensitive):

```no-highlight
IPHONE_40, IPHONE_47, IPHONE_55, IPHONE_58, IPHONE_61, IPHONE_65, IPHONE_67, IPAD_97, IPAD_105, IPAD_PRO_129, IPAD_PRO_3GEN_11, IPAD_PRO_3GEN_129, DESKTOP
```

A preview poster frame is set using `preview_frame_time_code`.

##### custom_product_page_id
Upload the screenshots in `screenshots_path` to a Custom Product Page instead of the app version. When this option is set, _deliver_ only uploads screenshots. See [Custom Product Pages](#custom-product-pages).

##### metadata_path
Path to the metadata you want to use. The folder has to be structured like this

![/img/actions/deliver_metadata.png](/img/actions/deliver_metadata.png)

If you run `deliver init` this will automatically be created for you.

##### app_clip_default_experience_metadata_path
Path to the App Clip metadata you want to use. The folder has to be structured like this

![/img/actions/deliver_metadata.png](/img/actions/deliver_app_clip_metadata_from_folder.png)

##### force

```ruby-skip-tests
force(true)
```
If set to `true`, no HTML report will be generated before the actual upload. You can also pass `--force` when calling _deliver_.


##### App pricing

Use one pricing option per upload. Set `price_tier: 0` for free, or pass a decimal string such as `price: "0.99"` for US$0.99 when the base territory is USA. Nonzero legacy tiers are unsupported. The change takes effect immediately. Existing country overrides are retained. Manage changes to a scheduled base price in App Store Connect.

Pricing uses the app's existing base territory. For initial pricing, `price_base_territory` selects the base territory and defaults to USA when Apple supplies none. Storefront availability is configured separately.

If multiple points have the same customer price, choose the app-specific ID with `price_point_id`. To list the points for a US base territory, run the following command.

```no-highlight
fastlane spaceship api GET "/v1/apps/<app id>/appPricePoints?filter[territory]=USA" --paginate
```

##### Initial App Store availability

Set `initial_availability_territories: ["USA"]` (or `--initial_availability_territories USA`) to configure a new app's storefronts before submitting for review. Use App Store Connect's three-letter territory IDs (for example, `USA` for the United States). Only the listed storefronts are enabled, and new territories are not added automatically. Pricing is separate; for a free app use `price_tier: 0`.

If availability already matches, _deliver_ leaves it unchanged. If it differs, manage it in App Store Connect. If an availability request times out or its result cannot be verified, check App Store Connect before retrying.

##### trade_representative_contact_information
Trade Representative Contact information for Korean App Store. Available options: `first_name`, `last_name`, `address_line1`, `address_line2`, `address_line3`, `city_name`, `state`, `country`, `postal_code`, `phone_number`, `email_address`, `is_displayed_on_app_store`.


```ruby-skip-tests
trade_representative_contact_information(
  first_name: "Felix",
  last_name: "Krause",
  address_line1: "1 Infinite Loop",
  address_line2: "",
  address_line3: null,
  city_name: "Cupertino",
  state: "California",
  country: "United States",
  postal_code: "95014",
  phone_number: "+43 123123123",
  email_address: "github@krausefx.com",
)
```

You can also provide these values by creating files in a `metadata/trade_representative_contact_information/` directory. The file names must match the pattern `<key>.txt` (e.g. `first_name.txt`, `address_line1.txt` etc.). The contents of each file will be used as the value for the matching key. Values provided in the `Deliverfile` or `Fastfile` will be take priority over values from these files.

`is_displayed_on_app_store` is the option on App Store Connect described as: `Display Trade Representative Contact Information on the Korean App Store`

##### app_review_information
Contact information for the app review team. Available options: `first_name`, `last_name`, `phone_number`, `email_address`, `demo_user`, `demo_password`, `notes`.


```ruby-skip-tests
app_review_information(
  first_name: "Felix",
  last_name: "Krause",
  phone_number: "+43 123123123",
  email_address: "github@krausefx.com",
  demo_user: "demoUser",
  demo_password: "demoPass",
  notes: "such notes, very text"
)
```

You can also provide these values by creating files in a `metadata/review_information/` directory. The file names must match the pattern `<key>.txt` (e.g. `first_name.txt`, `notes.txt` etc.). The contents of each file will be used as the value for the matching key. Values provided in the `Deliverfile` or `Fastfile` will be take priority over values from these files.

##### app_clip_review_information
Review information on the app clips for the app review team. Available options: `invocation_urls`


```ruby-skip-tests
app_clip_review_information(
  invocation_urls: ["http://localhost.com"]
)
```

You can also provide these values by creating files in a `metadata/app_clip_review_information/` directory. The file names must match the pattern `<key>.txt` (e.g. `invocation_urls`). The contents of each file will be used as the value for the matching key. Values provided in the `Deliverfile` or `Fastfile` will take priority over values from these files.

Example of the `invocation_urls.txt` file:


```
http://localhost.com/1, http://localhost.com/2
```


##### app_review_attachment_file
You can provide additional information to the app review team as a file attachment. As of this writing, Apple supports following file attachment formats: .pdf, .doc, .docx, .rtf, .pages, .xls, .xlsx, .numbers, .zip, .rar, .plist, .crash, .jpg, .png, .mp4, or .avi.

Provide an empty string (i.e. "", not null) to remove the existing attachment file (if any) from the review information being edited.

```ruby-skip-tests
app_review_attachment_file: "./readme.txt"
```

##### submission_information
Must be a hash. This is used as the last step for the deployment process, where you define if you use third party content or use encryption. [A list of available options](https://github.com/fastlane/fastlane/blob/master/spaceship/lib/spaceship/tunes/app_submission.rb).

```ruby-skip-tests
submission_information({
  add_id_info_serves_ads: true,
  ...
})
```

##### automatic_release
Should the app be released to all users once Apple approves it? If set to `false`, you'll have to manually release the update once it got approved.

```ruby-skip-tests
automatic_release(true)
# or
automatic_release(false)
```

##### phased_release

Enable or disable the phased releases feature of App Store Connect. If set to `true`, the update will be released over a 7 day period. Default behavior is to leave whatever you defined on App Store Connect.

```ruby-skip-tests
phased_release(true)
# or
phased_release(false)
```

##### reset_ratings

Reset your app's summary rating for all territories. If set to `true`, it will reset rating when this version is released. Default behavior is to keep existing rating.

```ruby-skip-tests
reset_ratings(true)
# or
reset_ratings(false)
```

##### app_rating_config_path
You can set the app age ratings using _deliver_. You'll have to create and store a `JSON` configuration file. Copy the [template](https://github.com/fastlane/fastlane/blob/master/deliver/assets/example_rating_config.json) to your project folder and pass the path to the `JSON` file using the `app_rating_config_path` option.

The keys/values on the top allow one of 3 strings: "NONE", "INFREQUENT_OR_MILD" or "FREQUENT_OR_INTENSE", and the items on the bottom allow false or true. More information in [#reference](#reference).

##### app_clip_header_images_path

A path to a folder containing subfolders for each language. Each language folder must contain
only one image and these images must be exactly 1800x1200px. These images will be used for the
[default App Clip experience](https://developer.apple.com/documentation/app_clips/configuring_the_launch_experience_of_your_app_clip/#3604096)
for this particular release.

See the [App Clip docs](#app-clips) for more info.

![/img/actions/deliver_app_clip_header_images.png](/img/actions/deliver_app_clip_header_images.png)

## Metadata

All options below are useful if you want to specify certain app metadata in your `Deliverfile` or `Fastfile`

### Localized

Localized values should be set like this

```ruby-skip-tests
description({
  'en-US' => "English Description here",
  'de-DE' => "Deutsche Beschreibung hier"
})
```

##### name
The title/name of the app

##### subtitle

Localized subtitle of the app

```ruby-skip-tests
subtitle(
  "en-US" => "Awesome English subtitle here",
  "de-DE" => "Jetzt mit deutschen Untertiteln!"
)
```

##### description
The description of the app

##### release_notes
The release_notes (What's new / Changelog) of the latest version

##### support_url, marketing_url, privacy_url
These URLs are shown in the AppStore

##### keywords

Keywords separated using a comma.

```ruby-skip-tests
keywords(
  "en-US" => "Keyword1, Keyword2"
)
```

##### promotional_text

Localized promotional text

```ruby-skip-tests
promotional_text(
  "en-US" => "Hey, you should totally buy our app, it's the best",
  "de-DE" => "App kaufen bitte"
)
```

##### app_icon
A path to a new app icon, which must be exactly 1024x1024px
```ruby-skip-tests
app_icon('./AppIcon.png')
```

##### apple_watch_app_icon
A path to a new app icon for the  Watch, which must be exactly 1024x1024px
```ruby-skip-tests
apple_watch_app_icon('./AppleWatchAppIcon.png')
```

##### platform

The platform of your application (a.e. ios, osx).

This option is optional. The default value is "ios" and deliver will ignore this option and figure out the platform from your binary if exactly one binary is present.

However, in the cases of no binaries or multiple binaries being present, you can specify a platform which you want to deliver explicitly.

The available options:

- 'ios'
- 'appletvos'
- 'xros'
- 'osx'

##### app_clip_default_experience_subtitle

The subtitle that shows up for the default App Clip experience.

See the [App Clip docs](#app-clips) for more info.

### Non-Localized

##### copyright
The up to date copyright information.
```ruby-skip-tests
copyright("#{Time.now.year} Felix Krause")
```

##### primary_category
The english name of the category you want to set (e.g. `Business`, `Books`)

See [#reference](#reference) for a list of available categories

##### secondary_category
The english name of the secondary category you want to set

##### primary_first_sub_category
The english name of the primary first sub category you want to set

##### primary_second_sub_category
The english name of the primary second sub category you want to set

##### secondary_first_sub_category
The english name of the secondary first sub category you want to set

##### secondary_second_sub_category
The english name of the secondary second sub category you want to set

##### app_clip_default_experience_action

The action button that shows up for the default App Clip experience. The valid options are listed below:

- `OPEN`
- `VIEW`
- `PLAY`

See the [App Clip docs](#app-clips) for more info.
</details>

# Custom Product Pages

_deliver_ can upload screenshots to a [Custom Product Page](https://developer.apple.com/app-store/custom-product-pages/) of your app. Pass the page's ID as `custom_product_page_id`:

```no-highlight
fastlane deliver --custom_product_page_id "2bd9652f-b015-4bbf-87cf-4d3e7f212e40" --screenshots_path "./screenshots/tarot"
```

```ruby
deliver(
  custom_product_page_id: "2bd9652f-b015-4bbf-87cf-4d3e7f212e40",
  screenshots_path: "./screenshots/tarot",
  overwrite_screenshots: true
)
```

- **The ID**: in App Store Connect, open the page under _Custom Product Pages_. The ID is labeled _Product Page ID_ at the bottom of the page. It is also the `ppid` parameter of the page's URL.
- **Only screenshots**: with `custom_product_page_id` set, _deliver_ uploads the screenshots to the page and does nothing else. The metadata, app previews, price tier and binary are not uploaded, precheck does not run, and nothing is submitted for review. A Custom Product Page is submitted for review on its own, in App Store Connect.
- **The version**: the screenshots go to the newest version of the page that can still be changed (_Prepare for Submission_ or _Rejected_). A version that is in a review submission (_Ready for Review_) cannot be changed: remove it from the submission first. To change an approved page, create a new version of it in App Store Connect first.
- **Languages**: the folder layout is the same as for `screenshots_path`. A language that the page does not have yet is added to it.
- **Modes**: `overwrite_screenshots` deletes the page's screenshots in each uploaded language first, and `sync_screenshots` (with `FASTLANE_ENABLE_BETA_DELIVER_SYNC_SCREENSHOTS`) uploads and deletes only the screenshots that changed, as for the app version. `edit_live` and `skip_screenshots` cannot be used with `custom_product_page_id`.

# Submit Build
_deliver_ allows you to promote an existing build to production. Below are examples to select a previously uploaded build and submit it for review.

```no-highlight
fastlane deliver submit_build --build_number 830
```

### Submit build in a `Fastfile`

```ruby
lane :submit_review do
  deliver(
    build_number: '830',
    submit_for_review: true,
    automatic_release: true,
    force: true, # Skip HTMl report verification
    skip_metadata: true,
    skip_screenshots: true,
    skip_binary_upload: true
  )
end
```

Omit `build_number` to let _fastlane_ automatically select the latest build number for the current version being edited for release from App Store Connect.

### Compliance settings

Use the `submission_information` parameter for additional submission specifiers, including compliance settings. Look at the Spaceship's [`app_submission.rb`](https://github.com/fastlane/fastlane/blob/master/spaceship/lib/spaceship/tunes/app_submission.rb) file for options. See [this example](https://github.com/artsy/eigen/blob/faa02e2746194d8d7c11899474de9c517435eca4/fastlane/Fastfile#L131-L149).

```no-highlight
fastlane deliver submit_build --build_number 830 --submission_information "{\"export_compliance_uses_encryption\": false }"
```

### App Privacy Details

Starting on December 8, 2020, Apple announced that developers are required to provide app privacy details that will help users understand an app's privacy practices. _deliver_ does not allow for updating of this information but this can be done with the _upload_app_privacy_details_to_app_store_ action. More information on [Uploading App Privacy Details](https://docs.fastlane.tools/uploading-app-privacy-details)

# Credentials

A detailed description about how your credentials are handled is available in a [credentials_manager](https://github.com/fastlane/fastlane/tree/master/credentials_manager).

### How does this thing even work? Is magic involved? 🎩

Use an App Store Connect API key, or pass your password in the `FASTLANE_PASSWORD` environment variable. _fastlane_ stores it in the macOS keychain only when `FASTLANE_STORE_PASSWORDS_IN_KEYCHAIN` is set. (More information available on [CredentialsManager](https://github.com/fastlane/fastlane/tree/master/credentials_manager))

Before actually uploading anything to iTunes, _deliver_ will generate a HTML summary of the collected data.

_deliver_ uses the following techniques under the hood:

- The iTMSTransporter tool is used to upload the binary to App Store Connect. iTMSTransporter is a command line tool provided by Apple.
- For all metadata related actions _deliver_ uses [_spaceship_](https://github.com/fastlane/fastlane/tree/master/spaceship)

# Tips

## Available language codes
```no-highlight
ar-SA, bn-BD, ca, cs, da, de-DE, el, en-AU, en-CA, en-GB, en-US, es-ES, es-MX, fi, fr-CA, fr-FR, gu-IN, he, hi, hr, hu, id, it, ja, kn-IN, ko, ml-IN, mr-IN, ms, nl-NL, no, or-IN, pa-IN, pl, pt-BR, pt-PT, ro, ru, sk, sl-SI, sv, ta-IN, te-IN, th, tr, uk, ur-PK, vi, zh-Hans, zh-Hant
```

## Available Metadata Folder Options

_deliver_ allows for metadata to be set through `.txt` files in the metadata folder. This metadata folder location is defaulted to `./fastlane/metadata` but can be overridden through the `metadata_path` parameter. Below are all allowed metadata options.


### Non-Localized Metadata

Key | Editable While Live | Directory | Filename
----|--------|--------|--------
  `copyright` | Yes | `<metadata_path>` | `copyright.txt`
  `primary_category` | No | `<metadata_path>` | `primary_category.txt`
  `secondary_category` | No | `<metadata_path>` | `secondary_category.txt`
  `primary_first_sub_category` | No | `<metadata_path>` | `primary_first_sub_category.txt`
  `primary_second_sub_category` | No | `<metadata_path>` | `primary_second_sub_category.txt`
  `secondary_first_sub_category` | No | `<metadata_path>` | `secondary_first_sub_category.txt`
  `secondary_second_sub_category` | No | `<metadata_path>` | `secondary_second_sub_category.txt`


### Localized Metadata

Key | Editable While Live | Directory | Filename
----|--------|--------|--------
  `name` | No | `<metadata_path>/<lang>/` | `name.txt`
  `subtitle` | No | `<metadata_path>/<lang>/` | `subtitle.txt`
  `privacy_url` | Yes | `<metadata_path>/<lang>/` | `privacy_url.txt`
  `apple_tv_privacy_policy` | No | `<metadata_path>/<lang>/` | `apple_tv_privacy_policy.txt`
  `description` | Yes | `<metadata_path>/<lang>/` | `description.txt`
  `keywords` | No | `<metadata_path>/<lang>/` | `keywords.txt`
  `release_notes` | Yes | `<metadata_path>/<lang>/` | `release_notes.txt`
  `support_url` | Yes | `<metadata_path>/<lang>/` | `support_url.txt`
  `marketing_url` | Yes | `<metadata_path>/<lang>/` | `marketing_url.txt`
  `promotional_text` | Yes | `<metadata_path>/<lang>/` | `promotional_text.txt`


### Review Information Metadata

Key | Editable While Live | Directory | Filename | Deprecated Filename
----|--------|--------|--------|--------
  `first_name` | Yes | `<metadata_path>/review_information` | `first_name.txt` | `review_first_name.txt`
  `last_name` | Yes | `<metadata_path>/review_information` | `last_name.txt` | `review_last_name.txt`
  `phone_number` | Yes | `<metadata_path>/review_information` | `phone_number.txt` | `review_phone_number.txt`
  `email_address` | Yes | `<metadata_path>/review_information` | `email_address.txt` | `review_email.txt`
  `demo_user` | Yes | `<metadata_path>/review_information` | `demo_user.txt` | `review_demo_user.txt`
  `demo_password` | Yes | `<metadata_path>/review_information` | `demo_password.txt` | `review_demo_password.txt`
  `notes` | Yes | `<metadata_path>/review_information` | `notes.txt` | `review_notes.txt`


## Available App Clip Metadata Folder Options

_deliver_ allows for metadata to be set through `.txt` files in the App Clip metadata folder. This folder can be set using `app_clip_default_experience_metadata_path`. Below are all the allowed metadata options.

### Non-Localized Metadata

Key | Editable While Live | Directory | Filename
----|--------|--------|--------
  `app_clip_default_experience_action` | No | `<app_clip_metadata_path>` | `app_clip_default_experience_action.txt`


### Localized Metadata

Key | Editable While Live | Directory | Filename
----|--------|--------|--------
  `app_clip_default_experience_subtitle` | No | `<app_clip_metadata_path>/<lang>/` | `app_clip_default_experience_subtitle.txt`


## Reference

<details markdown="1">
<summary>View all available categories, etc.</summary>

### Available Categories

- `FOOD_AND_DRINK`
- `BUSINESS`
- `EDUCATION`
- `SOCIAL_NETWORKING`
- `BOOKS`
- `SPORTS`
- `FINANCE`
- `REFERENCE`
- `GRAPHICS_AND_DESIGN`
- `DEVELOPER_TOOLS`
- `HEALTH_AND_FITNESS`
- `MUSIC`
- `WEATHER`
- `TRAVEL`
- `ENTERTAINMENT`
- `STICKERS`
- `GAMES`
- `LIFESTYLE`
- `MEDICAL`
- `MAGAZINES_AND_NEWSPAPERS`
- `UTILITIES`
- `SHOPPING`
- `PRODUCTIVITY`
- `NEWS`
- `PHOTO_AND_VIDEO`
- `NAVIGATION`

### Available Game Subcategories

- `MZGenre.Action`
- `MZGenre.Adventure`
- `MZGenre.Arcade`
- `MZGenre.Board`
- `MZGenre.Card`
- `MZGenre.Casino`
- `MZGenre.Dice`
- `MZGenre.Educational`
- `MZGenre.Family`
- `MZGenre.Music`
- `MZGenre.Puzzle`
- `MZGenre.Racing`
- `MZGenre.RolePlaying`
- `MZGenre.Simulation`
- `MZGenre.Sports`
- `MZGenre.Strategy`
- `MZGenre.Trivia`
- `MZGenre.Word`

- `GAMES_SPORTS`
- `GAMES_WORD`
- `GAMES_MUSIC`
- `GAMES_ADVENTURE`
- `GAMES_ACTION`
- `GAMES_ROLE_PLAYING`
- `GAMES_CASUAL`
- `GAMES_BOARD`
- `GAMES_TRIVIA`
- `GAMES_CARD`
- `GAMES_PUZZLE`
- `GAMES_CASINO`
- `GAMES_STRATEGY`
- `GAMES_SIMULATION`
- `GAMES_RACING`
- `GAMES_FAMILY`

### Available Stickers Subcategories

- `STICKERS_PLACES_AND_OBJECTS`
- `STICKERS_EMOJI_AND_EXPRESSIONS`
- `STICKERS_CELEBRATIONS`
- `STICKERS_CELEBRITIES`
- `STICKERS_MOVIES_AND_TV`
- `STICKERS_SPORTS_AND_ACTIVITIES`
- `STICKERS_EATING_AND_DRINKING`
- `STICKERS_CHARACTERS`
- `STICKERS_ANIMALS`
- `STICKERS_FASHION`
- `STICKERS_ART`
- `STICKERS_GAMING`
- `STICKERS_KIDS_AND_FAMILY`
- `STICKERS_PEOPLE`
- `STICKERS_MUSIC`

### Available age rating groups

#### Infrequent/Mild or Frequent/Intense

**Values**

- 0: None (Legacy value, use `NONE` instead)
- 1: Infrequent/Mild (Legacy value, use `INFREQUENT_OR_MILD` instead)
- 2: Frequent/Intense (Legacy value, use `FREQUENT_OR_INTENSE`instead)

- `NONE`
- `INFREQUENT`
- `INFREQUENT_OR_MILD`
- `FREQUENT`
- `FREQUENT_OR_INTENSE`

**Keys**

- `alcoholTobaccoOrDrugUseOrReferences`
- `contests`
- `gamblingSimulated`
- `gunsOrOtherWeapons`
- `horrorOrFearThemes`
- `matureOrSuggestiveThemes`
- `medicalOrTreatmentInformation`
- `profanityOrCrudeHumor`
- `sexualContentGraphicAndNudity`
- `sexualContentOrNudity`
- `socialMedia`
- `socialMediaAgeRestricted`
- `violenceCartoonOrFantasy`
- `violenceRealistic`
- `violenceRealisticProlongedGraphicOrSadistic`

#### Age Rating

**Values**

- `NONE`
- `NINE_PLUS`
- `THIRTEEN_PLUS`
- `SIXTEEN_PLUS`
- `EIGHTEEN_PLUS`
- `UNRATED`

**Keys**

- `ageRatingOverrideV2`

#### Korea Age Rating

**Values**

- `NONE`
- `FIFTEEN_PLUS`
- `NINETEEN_PLUS`

**Keys**

- `koreaAgeRatingOverride`

#### URL

**Keys**

- `developerAgeRatingInfoUrl`

#### Boolean

**Keys**

- `advertising`
- `ageAssurance`
- `datingAndRelationships`
- `gambling`
- `healthOrWellnessTopics`
- `lootBox`
- `messagingAndChat`
- `parentalControls`
- `sharedLocation`
- `unrestrictedWebAccess`
- `userGeneratedContent`

#### Kids Age

**Values**

- `FIVE_AND_UNDER`
- `SIX_TO_EIGHT`
- `NINE_TO_ELEVEN`
- `null`

**Keys**

- `kidsAgeBand`

</details>

<br />

## Default values

Deliver has a special `default` language code which allows you to provide values that are not localized, and which will be used as defaults when you don’t provide a specific localized value.

In order to use `default`, you will need to tell _deliver_ which languages your app uses. You can do this in either of two ways:

1. Create the folders named with the language in the metadata folder (i.e. fastlane/metadata/en-US or fastlane/metadata/de-DE)
2. Add the following to your `Deliverfile` `languages(['en-US','de-DE'])`

You can use this either in json within your `Deliverfile` and/or as folders in your metadata folder. _deliver_ will take the union of both language sets from the `Deliverfile` and from the metadata folder and create on single set of languages which will be enabled.

Imagine that you have localized data for the following language codes:  ```en-US, de-DE, el, it```

You can set the following in your `Deliverfile`

```ruby-skip-tests
release_notes({
  'default' => "Shiny and new",
  'de-DE' => "glaenzend und neu"
})
```

Deliver will use "Shiny and new" for en-US, el and it.

It will use "glaenzend und neu" for de-DE.

You can do the same with folders

```
   default
      keywords.txt
      marketing_url.txt
      name.txt
      privacy_url.txt
      support_url.txt
      release_notes.txt
   en-US
      description.txt
   de-DE
      description.txt
   el
      description.txt
   it
      description.txt
```

In this case, default values for keywords, urls, name and release notes are used in all localizations, but each language has a fully localized description

## Uploading screenshots for "iPad Pro (12.9-inch) (3rd generation)"

[Starting March 20, 2019 Apple's App Store](https://developer.apple.com/news/?id=03202019a) requires 12.9-inch iPad Pro (3rd generation) screenshots additionally to the iPad Pro 2nd generation [screenshots](https://help.apple.com/app-store-connect/#/devd274dd925). As fastlane historically uses the screenshot dimensions to determine the "display family" of a screenshot, this poses a problem as both use the same dimensions and are recognized as the same device family.

For fastlane 2.230.0 and later, screenshots with the shared 12.9-inch iPad Pro resolution are treated as 3rd generation (and later) by default. To upload to the 2nd generation slot, include either `APP_IPAD_PRO_129` or both `12.9` and `2nd generation` in the filename.

> Note: For fastlane versions earlier than 2.230.0, a screenshot of a 12.9-inch iPad Pro (3rd generation) must contain either the string `iPad Pro (12.9-inch) (3rd generation)`, `IPAD_PRO_3GEN_129`, or `ipadPro129` (Apple's internal naming of the display family for the 3rd generation iPad Pro) in its filename to be assigned the correct display family and to be uploaded to the correct screenshot slot in your app's metadata.

## Automatically create screenshots

If you want to integrate _deliver_ with [_snapshot_](https://docs.fastlane.tools/actions/snapshot/), check out [_fastlane_](https://fastlane.tools)!

## Jenkins integration
Detailed instructions about how to set up _deliver_ and _fastlane_ in `Jenkins` can be found in the [fastlane README](https://docs.fastlane.tools/best-practices/continuous-integration/#jenkins-integration).

## Firewall Issues

_deliver_ uses the iTunes Transporter to upload metadata and binaries. In case you are behind a firewall, you can specify a different transporter protocol using

```no-highlight
DELIVER_ITMSTRANSPORTER_ADDITIONAL_UPLOAD_PARAMETERS="-t DAV" fastlane deliver
```

## HTTP Proxy
By default, _deliver_ uploads with altool. If you upload with a separately installed Transporter instead (`FASTLANE_ITUNES_TRANSPORTER_USE_SHELL_SCRIPT` and `FASTLANE_ITUNES_TRANSPORTER_PATH`, as on Linux), it runs on its own Java runtime, which ignores the system proxy settings. Pass the proxy as Java options:

```no-highlight
DELIVER_ITMSTRANSPORTER_ADDITIONAL_UPLOAD_PARAMETERS="-Dhttps.proxyHost=myproxy.example.com -Dhttps.proxyPort=8080" fastlane deliver
```

Its Java runtime turns off Basic authentication to HTTPS proxies (`jdk.http.auth.tunneling.disabledSchemes=Basic` in the Transporter's `java/conf/net.properties`).

## Limit
App Store Connect has a limit of 150 binary uploads per day.

## Editing the `Deliverfile`
Change syntax highlighting to *Ruby*.

## Provider Short Name
If you are on multiple App Store Connect teams, _deliver_ needs a provider short name to know where to upload your binary. _deliver_ will try to use the long name of the selected team to detect the provider short name. To override the detected value with an explicit one, use the `itc_provider` option.

## Provider Public ID
The provider public ID to be used with altool (--provider-public-id). This value will override the automatically detected provider value for altool uploads. Required after Xcode 26 when your account is associated with multiple providers and using username/app-password authentication.

## App Clips

You can optionally specify the default App Clip experience using the following options:
- `app_clip_default_experience_action`
- `app_clip_default_experience_subtitle`
- `app_clip_header_images_path`

The default App Store Connect behavior is to not carry-over the previous version's default App Clip
experience metadata. This is a contradictory behavior because it automatically carries over all
other version metadata when creating a new version.

_deliver_ fixes this issue by carrying over the previous version's default App Clip
experience metadata by default, even if the options above are not specified.

Example usage in your `Deliverfile`:

```ruby-skip-tests
deliver(
  app_clip_default_experience_action: "PLAY",
  app_clip_default_experience_subtitle: {
    "en-US": "this is a test from fastlane",
    "es-MX": "está es una prueba de fastlane"
  },
  app_clip_header_images_path: "./fastlane/app-clip-header-images"
)
```

Note that the **default** App Clip experience and the **advanced** App Clip experiences are
different, [Apple explains this here](https://developer.apple.com/documentation/app_clips/configuring_the_launch_experience_of_your_app_clip/#3671988).

## Creative assets (product page header and search results)

Use `creative_assets` to upload PNG or JPEG images to Apple's App Asset Library and place them on an editable App Store version. Each entry specifies a locale, a file, a placement type, and a placement group. Supported types are `PRODUCT_PAGE_HEADER_ASSET` and `APP_STORE_SEARCH_RESULTS_ASSET` (organic search results).

Placement groups and image requirements come from Apple's current reference data, not from screenshot display types. Authenticate with an App Store Connect API key, then inspect the catalog:

```ruby-skip-tests
app_store_connect_api_key(key_id: ENV['ASC_KEY_ID'], issuer_id: ENV['ASC_ISSUER_ID'], key_filepath: ENV['ASC_KEY_FILEPATH'])
reference = Spaceship::ConnectAPI::AppAssetLibraryRefDatum.all.first
header = reference.placement_types.find { |item| item['placementTypeId'] == 'PRODUCT_PAGE_HEADER_ASSET' }
puts header['specMappings'] # placementGroupId and accepted image/video specification IDs
puts reference.image_specs # image dimensions, file formats and other requirements
puts reference.features # placement policies and limits for APP_STORE_VERSIONS
```

Choose a supported group from that catalog and export an image matching one of its image specifications:

```ruby-skip-tests
deliver(
  skip_binary_upload: true,
  skip_screenshots: true,
  creative_assets: [
    {
      locale: 'en-US',
      path: './fastlane/creative-assets/header.png',
      placement_type: 'PRODUCT_PAGE_HEADER_ASSET',
      placement_group: ENV.fetch('ASC_HEADER_PLACEMENT_GROUP')
    },
    {
      locale: 'en-US',
      path: './fastlane/creative-assets/search.png',
      placement_type: 'APP_STORE_SEARCH_RESULTS_ASSET',
      placement_group: ENV.fetch('ASC_SEARCH_PLACEMENT_GROUP')
    }
  ]
)
```

- `skip_screenshots` and `overwrite_screenshots` do not affect creative assets. No creative assets are uploaded unless `creative_assets` is provided.
- Before uploading metadata or screenshots, _deliver_ checks each target against Apple's catalog and checks existing localizations for occupied placements. Set `overwrite_creative_assets: true` to replace an occupied placement for the configured locale, type, and group. Source assets in Asset Library are retained.
- The uploader checks all targets against the current catalog, uploads and processes every unique image (waiting up to 300 seconds per image), and checks every target's returned `specId` before deleting or creating any placements. If preparation fails, existing placements are preserved; already uploaded source images remain in Asset Library.
- Apple requires delete/create to replace a placement; replacement and multi-target runs are not atomic. A later placement failure can leave earlier targets updated or a target without its old placement. On deletion or creation failure, the uploader reads back that target once and stops with its locale/type/group, old placement IDs, new image ID, and observed state. Readback can be stale or fail, so it does not establish whether the failed request took effect. After the API client reports a placement failure, the uploader stops. The API client handles HTTP 429 backoff and can retry a POST if the connection failed before the request was sent. Check the current placements and exact image IDs in App Store Connect before deciding whether to retry or restore a placement. Rerunning uploads new source images and can replace placements again.
- Use the same path in multiple entries to upload a universal image once and reuse it within that run. Each placement must accept the image's specification. Subsequent runs upload a new asset; there is no checksum-based synchronization.
- The metadata upload can create missing localizations. Before uploading any creative images, _deliver_ checks the targets again and requires every configured locale to exist. Creative assets require an editable version. Passing `edit_live` or `use_live_version` alongside `creative_assets` as parameters raises a configuration error. Enabling either live option through the environment or a Deliverfile also stops the run before any uploads. The supported version states are `PREPARE_FOR_SUBMISSION`, `DEVELOPER_REJECTED`, `REJECTED`, `METADATA_REJECTED`, and `INVALID_BINARY`.
- Creative images are not included in the generated HTML screenshot preview. Check their appearance in App Store Connect before submission.
- Placement submission follows the parent App Store version via `submit_for_review`. Standalone asset review, video creative assets, custom product pages, and product page optimization are not implemented by this option.

See Apple's [asset management guide](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-your-app-store-assets), [image upload workflow](https://developer.apple.com/documentation/appstoreconnectapi/uploading-and-managing-image-assets), and [placement workflow](https://developer.apple.com/documentation/appstoreconnectapi/placing-assets-on-your-app-store-surfaces).

<hr />


upload_to_app_store ||
---|---
Supported platforms | ios, mac
Author | @KrauseFx



## Examples {#examples}

```ruby
upload_to_app_store(
  force: true, # Set to true to skip verification of HTML preview
  itc_provider: "abcde12345" # pass a specific value to the iTMSTransporter -itc_provider option
)
```

```ruby
deliver   # alias for "upload_to_app_store"
```

```ruby
appstore  # alias for "upload_to_app_store"
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `api_key_path` | Path to your App Store Connect API Key JSON file (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-json-file) | DELIVER_<wbr>API_<wbr>KEY_<wbr>PATH,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY_<wbr>PATH | 
  `api_key` | Your App Store Connect API Key information (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-hash-option) | DELIVER_<wbr>API_<wbr>KEY,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY | 
  `username` | Your Apple ID Username | DELIVER_<wbr>USERNAME | [*](#parameters-legend-dynamic)
  `custom_product_page_id` | The ID of a Custom Product Page ('Product Page ID' in App Store Connect) to upload the screenshots to. Only the screenshots are uploaded: metadata, binary and submission are skipped | DELIVER_<wbr>CUSTOM_<wbr>PRODUCT_<wbr>PAGE_<wbr>ID | 
  `app_identifier` | The bundle identifier of your app | DELIVER_<wbr>APP_<wbr>IDENTIFIER | [*](#parameters-legend-dynamic)
  `app_version` | The version that should be edited or created | DELIVER_<wbr>APP_<wbr>VERSION | 
  `ipa` | Path to your ipa file | DELIVER_<wbr>IPA_<wbr>PATH | [*](#parameters-legend-dynamic)
  `pkg` | Path to your pkg file | DELIVER_<wbr>PKG_<wbr>PATH | [*](#parameters-legend-dynamic)
  `build_number` | If set the given build number (already uploaded to iTC) will be used instead of the current built one | DELIVER_<wbr>BUILD_<wbr>NUMBER | 
  `platform` | The platform to use (optional) | DELIVER_<wbr>PLATFORM | `ios`
  `edit_live` | Modify live metadata, this option disables ipa upload and screenshot upload | DELIVER_<wbr>EDIT_<wbr>LIVE | `false`
  `use_live_version` | Force usage of live version rather than edit version | DELIVER_<wbr>USE_<wbr>LIVE_<wbr>VERSION | `false`
  `metadata_path` | Path to the folder containing the metadata files | DELIVER_<wbr>METADATA_<wbr>PATH | 
  `screenshots_path` | Path to the folder containing the screenshots | DELIVER_<wbr>SCREENSHOTS_<wbr>PATH | 
  `app_clip_header_images_path` | Path to the folder containing the app clip header images | DELIVER_<wbr>APP_<wbr>CLIP_<wbr>HEADER_<wbr>IMAGES_<wbr>PATH | 
  `app_clip_default_experience_metadata_path` | Path to the folder containing the app clip default experience metadata | DELIVER_<wbr>APP_<wbr>CLIP_<wbr>DEFAULT_<wbr>EXPERIENCE_<wbr>METADATA_<wbr>PATH | 
  `creative_assets` | Creative image placements, each with locale, path, placement_type and placement_group |  | 
  `overwrite_creative_assets` | Replace existing creative asset placements for the explicitly configured targets |  | `false`
  `app_previews_path` | Path to the folder containing localized App Preview videos | DELIVER_<wbr>APP_<wbr>PREVIEWS_<wbr>PATH | 
  `preview_frame_time_code` | Time code for the App Preview still frame written as hour:minute:second:centisecond (e.g. 00:00:00:01) | DELIVER_<wbr>PREVIEW_<wbr>FRAME_<wbr>TIME_<wbr>CODE | `00:00:05:00`
  `overwrite_preview_videos` | Clear all previously uploaded App Preview videos before uploading the new ones | DELIVER_<wbr>OVERWRITE_<wbr>PREVIEW_<wbr>VIDEOS | `false`
  `skip_binary_upload` | Skip uploading an ipa or pkg to App Store Connect | DELIVER_<wbr>SKIP_<wbr>BINARY_<wbr>UPLOAD | `false`
  `skip_screenshots` | Don't upload the screenshots | DELIVER_<wbr>SKIP_<wbr>SCREENSHOTS | `false`
  `skip_metadata` | Don't upload the metadata (e.g. title, description). This will still upload screenshots | DELIVER_<wbr>SKIP_<wbr>METADATA | `false`
  `skip_app_version_update` | Don’t create or update the app version that is being prepared for submission | DELIVER_<wbr>SKIP_<wbr>APP_<wbr>VERSION_<wbr>UPDATE | `false`
  `force` | Skip verification of HTML preview file or overwrite existing metadata without prompt (download_metadata) | DELIVER_<wbr>FORCE | `false`
  `overwrite_screenshots` | Clear all previously uploaded screenshots before uploading the new ones | DELIVER_<wbr>OVERWRITE_<wbr>SCREENSHOTS | `false`
  `screenshot_processing_timeout` | Timeout in seconds to wait before considering screenshot processing as failed, used to handle cases where uploads to the App Store are stuck in processing | DELIVER_<wbr>SCREENSHOT_<wbr>PROCESSING_<wbr>TIMEOUT | `3600`
  `sync_screenshots` | Sync screenshots with local ones. This is currently beta option so set true to 'FASTLANE_ENABLE_BETA_DELIVER_SYNC_SCREENSHOTS' environment variable as well | DELIVER_<wbr>SYNC_<wbr>SCREENSHOTS | `false`
  `submit_for_review` | Submit the new version for Review after uploading everything | DELIVER_<wbr>SUBMIT_<wbr>FOR_<wbr>REVIEW | `false`
  `verify_only` | Verifies archive with App Store Connect without uploading | DELIVER_<wbr>VERIFY_<wbr>ONLY | `false`
  `reject_if_possible` | Rejects the previously submitted build if it's in a state where it's possible | DELIVER_<wbr>REJECT_<wbr>IF_<wbr>POSSIBLE | `false`
  `version_check_wait_retry_limit` | After submitting a new version, App Store Connect takes some time to recognize the new version and we must wait until it's available before attempting to upload metadata for it. There is a mechanism that will check if it's available and retry with an exponential backoff if it's not available yet. This option specifies how many times we should retry before giving up. Setting this to a value below 5 is not recommended and will likely cause failures. Increase this parameter when Apple servers seem to be degraded or slow | DELIVER_<wbr>VERSION_<wbr>CHECK_<wbr>WAIT_<wbr>RETRY_<wbr>LIMIT | `7`
  `automatic_release` | Should the app be automatically released once it's approved? (Cannot be used together with `auto_release_date`) | DELIVER_<wbr>AUTOMATIC_<wbr>RELEASE | 
  `auto_release_date` | Date in milliseconds for automatically releasing on pending approval (Cannot be used together with `automatic_release`) | DELIVER_<wbr>AUTO_<wbr>RELEASE_<wbr>DATE | 
  `phased_release` | Enable the phased release feature of iTC | DELIVER_<wbr>PHASED_<wbr>RELEASE | `false`
  `reset_ratings` | Reset the summary rating when you release a new version of the application | DELIVER_<wbr>RESET_<wbr>RATINGS | `false`
  `price_tier` | Set 0 for a free app. For paid apps use price or price_point_id | DELIVER_<wbr>PRICE_<wbr>TIER | 
  `price` | Immediate customer price as a decimal string in the base territory's currency, such as '0.99' for USA | DELIVER_<wbr>PRICE | 
  `price_point_id` | App-specific App Store Connect price point ID in the base territory | DELIVER_<wbr>PRICE_<wbr>POINT_<wbr>ID | 
  `price_base_territory` | Pricing base territory ID, such as USA. Uses the existing base territory, or USA for initial pricing | DELIVER_<wbr>PRICE_<wbr>BASE_<wbr>TERRITORY | 
  `initial_availability_territories` | Storefront IDs (such as USA) to enable on an app with no availability configured. Does not edit existing availability | DELIVER_<wbr>INITIAL_<wbr>AVAILABILITY_<wbr>TERRITORIES | 
  `app_rating_config_path` | Path to the app rating's config | DELIVER_<wbr>APP_<wbr>RATING_<wbr>CONFIG_<wbr>PATH | 
  `submission_information` | Extra information for the submission (e.g. compliance specifications) |  | 
  `team_id` | The ID of your App Store Connect team if you're in multiple teams | DELIVER_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `team_name` | The name of your App Store Connect team if you're in multiple teams | DELIVER_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `dev_portal_team_id` | The short ID of your Developer Portal team, if you're in multiple teams. Different from your iTC team ID! | DELIVER_<wbr>DEV_<wbr>PORTAL_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `dev_portal_team_name` | The name of your Developer Portal team if you're in multiple teams | DELIVER_<wbr>DEV_<wbr>PORTAL_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `itc_provider` | The provider short name to be used with the iTMSTransporter to identify your team. This value will override the automatically detected provider short name. To get provider short name run `xcrun iTMSTransporter -m provider -u 'USERNAME' -p 'PASSWORD' -account_type itunes_connect -v off`. The short names of providers should be listed in the second column | DELIVER_<wbr>ITC_<wbr>PROVIDER | [*](#parameters-legend-dynamic)
  `provider_public_id` | The provider public ID to be used with altool (--provider-public-id). This value will override the automatically detected provider value for altool uploads. Required after Xcode 26 when your account is associated with multiple providers and using username/app-password authentication | DELIVER_<wbr>PROVIDER_<wbr>PUBLIC_<wbr>ID | [*](#parameters-legend-dynamic)
  `run_precheck_before_submit` | Run precheck before submitting to app review | DELIVER_<wbr>RUN_<wbr>PRECHECK_<wbr>BEFORE_<wbr>SUBMIT | `true`
  `precheck_default_rule_level` | The default precheck rule level unless otherwise configured | DELIVER_<wbr>PRECHECK_<wbr>DEFAULT_<wbr>RULE_<wbr>LEVEL | `:warn`
  `individual_metadata_items` | **DEPRECATED!** Removed after the migration to the new App Store Connect API in June 2020 - An array of localized metadata items to upload individually by language so that errors can be identified. E.g. ['name', 'keywords', 'description']. Note: slow | DELIVER_<wbr>INDIVUDAL_<wbr>METADATA_<wbr>ITEMS,<br>DELIVER_<wbr>INDIVIDUAL_<wbr>METADATA_<wbr>ITEMS | 
  `app_icon` | **DEPRECATED!** Removed after the migration to the new App Store Connect API in June 2020 - Metadata: The path to the app icon | DELIVER_<wbr>APP_<wbr>ICON_<wbr>PATH | 
  `apple_watch_app_icon` | **DEPRECATED!** Removed after the migration to the new App Store Connect API in June 2020 - Metadata: The path to the Apple Watch app icon | DELIVER_<wbr>APPLE_<wbr>WATCH_<wbr>APP_<wbr>ICON_<wbr>PATH | 
  `copyright` | Metadata: The copyright notice | DELIVER_<wbr>COPYRIGHT | 
  `primary_category` | Metadata: The english name of the primary category (e.g. `Business`, `Books`) | DELIVER_<wbr>PRIMARY_<wbr>CATEGORY | 
  `secondary_category` | Metadata: The english name of the secondary category (e.g. `Business`, `Books`) | DELIVER_<wbr>SECONDARY_<wbr>CATEGORY | 
  `primary_first_sub_category` | Metadata: The english name of the primary first sub category (e.g. `Educational`, `Puzzle`) | DELIVER_<wbr>PRIMARY_<wbr>FIRST_<wbr>SUB_<wbr>CATEGORY | 
  `primary_second_sub_category` | Metadata: The english name of the primary second sub category (e.g. `Educational`, `Puzzle`) | DELIVER_<wbr>PRIMARY_<wbr>SECOND_<wbr>SUB_<wbr>CATEGORY | 
  `secondary_first_sub_category` | Metadata: The english name of the secondary first sub category (e.g. `Educational`, `Puzzle`) | DELIVER_<wbr>SECONDARY_<wbr>FIRST_<wbr>SUB_<wbr>CATEGORY | 
  `secondary_second_sub_category` | Metadata: The english name of the secondary second sub category (e.g. `Educational`, `Puzzle`) | DELIVER_<wbr>SECONDARY_<wbr>SECOND_<wbr>SUB_<wbr>CATEGORY | 
  `trade_representative_contact_information` | **DEPRECATED!** This is no longer used by App Store Connect - Metadata: A hash containing the trade representative contact information |  | 
  `app_review_information` | Metadata: A hash containing the review information |  | 
  `app_clip_review_information` | Metadata: A hash containing the app clip review information |  | 
  `app_review_attachment_file` | Metadata: Path to the app review attachment file | DELIVER_<wbr>APP_<wbr>REVIEW_<wbr>ATTACHMENT_<wbr>FILE | 
  `routing_app_coverage_file` | Metadata: Path to the routing app coverage file (`.geojson`) that is required for routing apps | DELIVER_<wbr>ROUTING_<wbr>APP_<wbr>COVERAGE_<wbr>FILE | 
  `description` | Metadata: The localised app description |  | 
  `name` | Metadata: The localised app name |  | 
  `subtitle` | Metadata: The localised app subtitle |  | 
  `keywords` | Metadata: An array of localised keywords |  | 
  `promotional_text` | Metadata: An array of localised promotional texts |  | 
  `release_notes` | Metadata: Localised release notes for this version |  | 
  `privacy_url` | Metadata: Localised privacy url |  | 
  `apple_tv_privacy_policy` | Metadata: Localised Apple TV privacy policy text |  | 
  `support_url` | Metadata: Localised support url |  | 
  `marketing_url` | Metadata: Localised marketing url |  | 
  `languages` | Metadata: List of languages to activate | DELIVER_<wbr>LANGUAGES | 
  `ignore_language_directory_validation` | Ignore errors when invalid languages are found in metadata and screenshot directories | DELIVER_<wbr>IGNORE_<wbr>LANGUAGE_<wbr>DIRECTORY_<wbr>VALIDATION | `false`
  `precheck_include_in_app_purchases` | Should precheck check in-app purchases? | PRECHECK_<wbr>INCLUDE_<wbr>IN_<wbr>APP_<wbr>PURCHASES | `true`
  `app_clip_default_experience_subtitle` | The localized subtitle for the default app clip experience | DELIVER_<wbr>APP_<wbr>CLIP_<wbr>DEFAULT_<wbr>EXPERIENCE_<wbr>SUBTITLE | 
  `app_clip_default_experience_action` | Action for the default app clip experience (OPEN, VIEW, PLAY) | DELIVER_<wbr>APP_<wbr>CLIP_<wbr>DEFAULT_<wbr>EXPERIENCE_<wbr>ACTION | 
  `app` | The (spaceship) app ID of the app you want to use/modify | DELIVER_<wbr>APP_<wbr>ID | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action upload_to_app_store
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run upload_to_app_store
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run upload_to_app_store parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/upload_to_app_store.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
