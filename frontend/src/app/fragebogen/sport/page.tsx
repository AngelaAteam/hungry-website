import type { Metadata } from 'next'
import Rahmen from '../Rahmen'
import Flow, { type Bogen } from '../Flow'
import bogen from '../config/sport.json'

export const metadata: Metadata = {
  title: 'Fragebogen Sport & Training — Stay Hungry',
  description: 'Fragebogen zu Sport, Training und Alltagsbewegung. Nur per Link, nicht öffentlich.',
  robots: { index: false, follow: false },
}

export default function Seite() {
  return (
    <Rahmen>
      <Flow bogen={bogen as Bogen} />
    </Rahmen>
  )
}
