source "https://rubygems.org"

# Static Jekyll site. Jekyll 4 runs on Ruby 3.3; the github-pages gem pins Jekyll 3.x
# and is not needed (GitHub Pages builds with its own toolchain and ignores this file).
gem "jekyll", "~> 4.3"

# Needed on Ruby 3+ for `jekyll serve`, and by Windows file watching.
gem "webrick", "~> 1.8"
gem "tzinfo-data", platforms: [:windows, :jruby]
gem "wdm", "~> 0.2", platforms: [:windows]

# Standard-library gems that are no longer default gems on newer Ruby.
gem "csv", ">= 3.3"
gem "base64", ">= 0.3.0"
gem "bigdecimal", ">= 3.1"
