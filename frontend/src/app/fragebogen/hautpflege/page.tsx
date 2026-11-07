import type { Metadata } from 'next'
import Rahmen from '../Rahmen'
import Flow, { type Bogen } from '../Flow'
import bogen from '../config/hautpflege.json'

export const metadata: Metadata = {
  title: 'Fragebogen Hautpflege — Stay Hungry',
  description: 'Fragebogen zu Haut, Routine und Alltag. Nur per Link, nicht öffentlich.',
  robots: { index: false, follow: false },
}

export default function Seite() {
  return (
    <Rahmen>
      <Flow bogen={bogen as Bogen} />
    </Rahmen>
  )
}
