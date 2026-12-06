// Logos shown in the project cards' tech chips, keyed by the exact name used in a project's `stack`
// in content.ts. A stack entry with no logo here still shows, as a plain text chip.
// Source images are trimmed and squared to 96x96 PNGs in src/assets/tech.
import bigquery from './assets/tech/bigquery.png'
import differentialEquations from './assets/tech/differential-equations.png'
import firebase from './assets/tech/firebase.png'
import geojson from './assets/tech/geojson.png'
import numpy from './assets/tech/numpy.png'
import postgresql from './assets/tech/postgresql.png'
import python from './assets/tech/python.png'
import qgis from './assets/tech/qgis.png'
import react from './assets/tech/react.png'
import scipy from './assets/tech/scipy.png'
import statisticalAnalysis from './assets/tech/statistical-analysis.png'
import supabase from './assets/tech/supabase.png'
import swift from './assets/tech/swift.png'
import swiftui from './assets/tech/swiftui.png'
import widgetkit from './assets/tech/widgetkit.png'

export const techLogos: Record<string, string> = {
  BigQuery: bigquery,
  'Differential Equations': differentialEquations,
  Firebase: firebase,
  GeoJSON: geojson,
  NumPy: numpy,
  PostgreSQL: postgresql,
  Python: python,
  QGIS: qgis,
  React: react,
  SciPy: scipy,
  'Statistical Analysis': statisticalAnalysis,
  Supabase: supabase,
  Swift: swift,
  SwiftUI: swiftui,
  WidgetKit: widgetkit,
}
