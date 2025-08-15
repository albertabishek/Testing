"use client"

import { useReportWebVitals } from "next/web-vitals"

export default function WebVitals() {
  useReportWebVitals((metric) => {
    // In a real Google Analytics setup, you would send this data using gtag or a similar method.
    // For demonstration, we'll log it to the console and simulate sending it.
    console.log(metric)

    // Example of sending to an external analytics system (replace with your actual GA implementation)
    const body = JSON.stringify(metric)
    const url = "https://www.google-analytics.com/collect" // Placeholder URL, replace with your actual GA endpoint or gtag call

    // Use `navigator.sendBeacon()` if available, falling back to `fetch()`.
    // This is a common pattern for sending analytics data to avoid blocking the main thread.
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, body)
    } else {
      fetch(url, { body, method: "POST", keepalive: true })
    }

    // If you have Google Analytics initialized with `window.gtag`, you might do something like:
    /*
    if (window.gtag) {
      window.gtag('event', metric.name, {
        value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
        event_label: metric.id,
        non_interaction: true,
      });
    }
    */
  })
  return null // This component doesn't render anything visible
}
