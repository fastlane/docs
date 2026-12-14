<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/match_nuke.rb
-->

# match_nuke


Easily nuke your certificate and provisioning profiles (via _match_)




> Use the match_nuke action to revoke your certificates and provisioning profiles.<br>Don't worry, apps that are already available in the App Store / TestFlight will still work.<br>Builds distributed via Ad Hoc or Enterprise will be disabled after nuking your account, so you'll have to re-upload a new build.<br>After clearing your account you'll start from a clean state, and you can run match to generate your certificates and profiles again.<br>More information: https://docs.fastlane.tools/actions/match/


match_nuke ||
---|---
Supported platforms | ios, mac
Author | @crazymanish



## Examples {#examples}

```ruby
match_nuke(type: "development")
```

```ruby
match_nuke(type: "development", api_key: app_store_connect_api_key)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `type` | Define the profile type, can be appstore, adhoc, development, enterprise, developer_id, mac_installer_distribution, developer_id_installer, pass_type_id | MATCH_<wbr>TYPE | `development`
  `additional_cert_types` | Create additional cert types needed for macOS installers (valid values: mac_installer_distribution, developer_id_installer) | MATCH_<wbr>ADDITIONAL_<wbr>CERT_<wbr>TYPES | 
  `readonly` | Only fetch existing certificates and profiles, don't generate new ones | MATCH_<wbr>READONLY | `false`
  `generate_apple_certs` | Create a certificate type for Xcode 11 and later (Apple Development or Apple Distribution) | MATCH_<wbr>GENERATE_<wbr>APPLE_<wbr>CERTS | [*](#parameters-legend-dynamic)
  `skip_provisioning_profiles` | Skip syncing provisioning profiles | MATCH_<wbr>SKIP_<wbr>PROVISIONING_<wbr>PROFILES | `false`
  `app_identifier` | The bundle identifier(s) of your app (comma-separated string or array of strings) | MATCH_<wbr>APP_<wbr>IDENTIFIER | [*](#parameters-legend-dynamic)
  `api_key_path` | Path to your App Store Connect API Key JSON file (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-json-file) | SIGH_<wbr>API_<wbr>KEY_<wbr>PATH,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY_<wbr>PATH | 
  `api_key` | Your App Store Connect API Key information (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-hash-option) | SIGH_<wbr>API_<wbr>KEY,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY | 
  `username` | Your Apple ID Username | MATCH_<wbr>USERNAME | [*](#parameters-legend-dynamic)
  `team_id` | The ID of your Developer Portal team if you're in multiple teams | FASTLANE_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `team_name` | The name of your Developer Portal team if you're in multiple teams | FASTLANE_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `storage_mode` | Define where you want to store your certificates | MATCH_<wbr>STORAGE_<wbr>MODE | `git`
  `git_url` | URL to the git repo containing all the certificates | MATCH_<wbr>GIT_<wbr>URL | 
  `git_branch` | Specific git branch to use | MATCH_<wbr>GIT_<wbr>BRANCH | `master`
  `git_full_name` | git user full name to commit | MATCH_<wbr>GIT_<wbr>FULL_<wbr>NAME | 
  `git_user_email` | git user email to commit | MATCH_<wbr>GIT_<wbr>USER_<wbr>EMAIL | 
  `shallow_clone` | Make a shallow clone of the repository (truncate the history to 1 revision) | MATCH_<wbr>SHALLOW_<wbr>CLONE | `false`
  `clone_branch_directly` | Clone just the branch specified, instead of the whole repo. This requires that the branch already exists. Otherwise the command will fail | MATCH_<wbr>CLONE_<wbr>BRANCH_<wbr>DIRECTLY | `false`
  `git_basic_authorization` | Use a basic authorization header to access the git repo (e.g.: access via HTTPS, GitHub Actions, etc), usually a string in Base64. Needs git 2.31 or later | MATCH_<wbr>GIT_<wbr>BASIC_<wbr>AUTHORIZATION | 
  `git_bearer_authorization` | Use a bearer authorization header to access the git repo (e.g.: access to an Azure DevOps repository), usually a string in Base64. Needs git 2.31 or later | MATCH_<wbr>GIT_<wbr>BEARER_<wbr>AUTHORIZATION | 
  `git_private_key` | Use a private key to access the git repo (e.g.: access to GitHub repository via Deploy keys), usually a id_rsa named file or the contents hereof | MATCH_<wbr>GIT_<wbr>PRIVATE_<wbr>KEY | 
  `google_cloud_bucket_name` | Name of the Google Cloud Storage bucket to use | MATCH_<wbr>GOOGLE_<wbr>CLOUD_<wbr>BUCKET_<wbr>NAME | 
  `google_cloud_keys_file` | Path to the gc_keys.json file | MATCH_<wbr>GOOGLE_<wbr>CLOUD_<wbr>KEYS_<wbr>FILE | 
  `google_cloud_project_id` | ID of the Google Cloud project to use for authentication | MATCH_<wbr>GOOGLE_<wbr>CLOUD_<wbr>PROJECT_<wbr>ID | 
  `skip_google_cloud_account_confirmation` | Skips confirming to use the system google account | MATCH_<wbr>SKIP_<wbr>GOOGLE_<wbr>CLOUD_<wbr>ACCOUNT_<wbr>CONFIRMATION | `false`
  `s3_region` | Name of the S3 region | MATCH_<wbr>S3_<wbr>REGION | 
  `s3_access_key` | S3 access key | MATCH_<wbr>S3_<wbr>ACCESS_<wbr>KEY | 
  `s3_secret_access_key` | S3 secret access key | MATCH_<wbr>S3_<wbr>SECRET_<wbr>ACCESS_<wbr>KEY | 
  `s3_session_token` | S3 session token | MATCH_<wbr>S3_<wbr>SESSION_<wbr>TOKEN | 
  `s3_bucket` | Name of the S3 bucket | MATCH_<wbr>S3_<wbr>BUCKET | 
  `s3_object_prefix` | Prefix to be used on all objects uploaded to S3 | MATCH_<wbr>S3_<wbr>OBJECT_<wbr>PREFIX | 
  `s3_skip_encryption` | Skip encryption of all objects uploaded to S3. WARNING: only enable this on S3 buckets with sufficiently restricted permissions and server-side encryption enabled. See https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html | MATCH_<wbr>S3_<wbr>SKIP_<wbr>ENCRYPTION | `false`
  `gitlab_project` | GitLab Project Path (i.e. 'gitlab-org/gitlab') | MATCH_<wbr>GITLAB_<wbr>PROJECT | 
  `gitlab_host` | GitLab Host (i.e. 'https://gitlab.com') | MATCH_<wbr>GITLAB_<wbr>HOST | `https://gitlab.com`
  `job_token` | GitLab CI_JOB_TOKEN | CI_<wbr>JOB_<wbr>TOKEN | 
  `private_token` | GitLab Access Token | PRIVATE_<wbr>TOKEN | 
  `keychain_name` | Keychain the items should be imported to | MATCH_<wbr>KEYCHAIN_<wbr>NAME | `login.keychain`
  `keychain_password` | This might be required the first time you access certificates on a new mac. For the login/default keychain this is your macOS account password | MATCH_<wbr>KEYCHAIN_<wbr>PASSWORD | 
  `force` | Renew the provisioning profiles every time you run match | MATCH_<wbr>FORCE | `false`
  `force_for_new_devices` | Renew the provisioning profiles if the device count on the developer portal has changed. Ignored for profile types 'appstore' and 'developer_id' | MATCH_<wbr>FORCE_<wbr>FOR_<wbr>NEW_<wbr>DEVICES | `false`
  `include_mac_in_profiles` | Include Apple Silicon Mac devices in provisioning profiles for iOS/iPadOS apps | MATCH_<wbr>INCLUDE_<wbr>MAC_<wbr>IN_<wbr>PROFILES | `false`
  `include_all_certificates` | Include all matching certificates in the provisioning profile. Works only for the 'development' provisioning profile type | MATCH_<wbr>INCLUDE_<wbr>ALL_<wbr>CERTIFICATES | `false`
  `certificate_id` | Select certificate by id. Useful if multiple certificates are stored in one place | MATCH_<wbr>CERTIFICATE_<wbr>ID | 
  `force_for_new_certificates` | Renew the provisioning profiles if the certificate count on the developer portal has changed. Works only for the 'development' provisioning profile type. Requires 'include_all_certificates' option to be 'true' | MATCH_<wbr>FORCE_<wbr>FOR_<wbr>NEW_<wbr>CERTIFICATES | `false`
  `renew_expired_certs` | Automatically renew expired certificates. Note: to renew `developer_id` and `developer_id_installer` certificates you must log in with the Account Holder account by using username and password; App Store Connect API key doesn't work in this case. The expired certificate is removed from the match storage and a new one is created, but the old certificate is not revoked on the Apple Developer Portal — run `fastlane match nuke` if you need to free up certificate slots | MATCH_<wbr>RENEW_<wbr>EXPIRED_<wbr>CERTS | `false`
  `renew_certs_days_before_expiry` | With `renew_expired_certs`, also renew a certificate that expires within this many days | MATCH_<wbr>RENEW_<wbr>CERTS_<wbr>DAYS_<wbr>BEFORE_<wbr>EXPIRY | `0`
  `skip_confirmation` | Disables confirmation prompts during nuke, answering them with yes | MATCH_<wbr>SKIP_<wbr>CONFIRMATION | `false`
  `safe_remove_certs` | Remove certs from repository during nuke without revoking them on the developer portal | MATCH_<wbr>SAFE_<wbr>REMOVE_<wbr>CERTS | `false`
  `skip_docs` | Skip generation of a README.md for the created git repository | MATCH_<wbr>SKIP_<wbr>DOCS | `false`
  `platform` | Set the provisioning profile's platform to work with (i.e. ios, tvos, macos, catalyst) | MATCH_<wbr>PLATFORM | [*](#parameters-legend-dynamic)
  `derive_catalyst_app_identifier` | Enable this if you have the Mac Catalyst capability enabled and your project was created with Xcode 11.3 or earlier. Prepends 'maccatalyst.' to the app identifier for the provisioning profile mapping | MATCH_<wbr>DERIVE_<wbr>CATALYST_<wbr>APP_<wbr>IDENTIFIER | `false`
  `template_name` | **DEPRECATED!** Removed since May 2025 on App Store Connect API OpenAPI v3.8.0 - Learn more: https://docs.fastlane.tools/actions/match/#managed-capabilities - The name of provisioning profile template. If the developer account has provisioning profile templates (aka: custom entitlements), the template name can be found by inspecting the Entitlements drop-down while creating/editing a provisioning profile (e.g. "Apple Pay Pass Suppression Development") | MATCH_<wbr>PROVISIONING_<wbr>PROFILE_<wbr>TEMPLATE_<wbr>NAME | 
  `profile_name` | A custom name for the provisioning profile. This will replace the default provisioning profile name if specified | MATCH_<wbr>PROVISIONING_<wbr>PROFILE_<wbr>NAME | 
  `fail_on_name_taken` | Should the command fail if it was about to create a duplicate of an existing provisioning profile. It can happen due to issues on Apple Developer Portal, when profile to be recreated was not properly deleted first | MATCH_<wbr>FAIL_<wbr>ON_<wbr>NAME_<wbr>TAKEN | `false`
  `skip_certificate_matching` | Set to true if there is no access to Apple developer portal but there are certificates, keys and profiles provided. Only works with match import action | MATCH_<wbr>SKIP_<wbr>CERTIFICATE_<wbr>MATCHING | `false`
  `output_path` | Path in which to export certificates, key and profile | MATCH_<wbr>OUTPUT_<wbr>PATH | 
  `skip_set_partition_list` | Skips setting the partition list (which can sometimes take a long time). Setting the partition list is usually needed to prevent Xcode from prompting to allow a cert to be used for signing | MATCH_<wbr>SKIP_<wbr>SET_<wbr>PARTITION_<wbr>LIST | `false`
  `import_certificate_file_path` | File path of the certificate (.cer) to be imported. Only works with match import action | MATCH_<wbr>IMPORT_<wbr>CERTIFICATE_<wbr>FILE_<wbr>PATH | 
  `import_certificate_private_key_file_path` | File path of the certificate's private key (.p12) to be imported. Only works with match import action | MATCH_<wbr>IMPORT_<wbr>CERTIFICATE_<wbr>PRIVATE_<wbr>KEY_<wbr>FILE_<wbr>PATH | 
  `import_provisioning_profile_file_path` | File path of the provisioning profile (.mobileprovision or .provisionprofile) to be imported. Only works with match import action | MATCH_<wbr>IMPORT_<wbr>PROVISIONING_<wbr>PROFILE_<wbr>FILE_<wbr>PATH | 
  `force_legacy_encryption` | Force encryption to use legacy cbc algorithm for backwards compatibility with older match versions | MATCH_<wbr>FORCE_<wbr>LEGACY_<wbr>ENCRYPTION | `false`
  `offline_profile` | Enable profile with 'Offline Support' (7 day validity). Requires Apple ID login, not supported with App Store Connect API key authentication | MATCH_<wbr>OFFLINE_<wbr>PROFILE | `false`
  `verbose` | Print out extra information and all commands | MATCH_<wbr>VERBOSE | `false`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action match_nuke
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run match_nuke
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run match_nuke parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/match_nuke.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
