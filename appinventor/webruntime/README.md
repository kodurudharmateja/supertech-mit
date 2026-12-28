# Web Runtime (Experimental)

This directory provides App Inventor's experimental web runtime implementation.

## Prerequisites

In addition to the standard prerequisites for building App Inventor, you also need to have Gambit Scheme installed on your machine and the `gsc` executable on your PATH. For macOS, this can be accomplished via Homebrew with `brew install gambitscheme`. For other ways of installing Gambitscheme, please see the [Gambitscheme](https://gambitscheme.org/) website.

## Building & Serving

1. In a terminal, cd into this directory.
2. Run `ant` to compile the system
3. Run `ant serve` to serve the runtime at http://localhost:8000

The compiled files are kept in `dist`, so `ant serve` works without steps 1 and 2. It needs a Java 11 JDK.

## Connecting

The appengine module includes a new entry in the Connect menu titled "Test in Web". Selecting this option will open a new window hosting the runtime at localhost port 8000.

## Known Issues / Limitations

See "Test in Web" in `SUPERTECH.md` at the top of the repository.
