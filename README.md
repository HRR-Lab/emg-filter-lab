# EMG filter lab

**[Open the interactive demo](https://hrr-lab.github.io/emg.html)** · [Engineering portfolio](https://hrr-lab.github.io/)

Move the cutoff to see how a low-pass filter changes three synthetic tones. Try keeping the 60 and 150 Hz components while suppressing 420 Hz.

## Try it

At 250 Hz the filter retains more than 98% of the 60 Hz amplitude and less than 1% of the 420 Hz amplitude. Raise the cutoff to 550 Hz and compare the traces.

## Model and limits

The model samples at 2 kHz and applies a 61-tap Hann-windowed FIR filter. The plot compensates for its 15 ms delay. This new teaching example uses synthetic tones, not patient data or the original coursework filter.

## Run locally

Open `index.html` in a browser. All calculations run locally with no dependencies. To check the model and rendering logic, run `node test.cjs` from the repository root with Node.js 18 or newer.

This educational companion was built with AI assistance for Hasan Rayhan Rabbe’s portfolio.

## Inspect the data

Use **Download CSV** to export 101 input and filtered samples over 50 ms. The browser generates the file locally.
