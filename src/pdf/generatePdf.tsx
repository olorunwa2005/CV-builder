import { pdf } from '@react-pdf/renderer'
import { CVDocument } from './CVDocument'
import type { CVData } from '../types/cv'

export async function generateCVPdf(data: CVData): Promise<Blob> {
  return pdf(<CVDocument data={data} />).toBlob()
}
