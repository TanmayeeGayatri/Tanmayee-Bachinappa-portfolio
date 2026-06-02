import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tanmayee Bachinappa — Backend Systems Engineer',
  description: 'Backend Software Engineer specializing in distributed systems, Java, Spring Boot, Apache Kafka, and AWS cloud-native infrastructure.',
  keywords: ['Backend Engineer', 'Java', 'Spring Boot', 'Kafka', 'Distributed Systems', 'AWS', 'Microservices'],
  authors: [{ name: 'Tanmayee Bachinappa' }],
  openGraph: {
    title: 'Tanmayee Bachinappa — Backend Systems Engineer',
    description: 'Building distributed systems that scale. Java · Kafka · Spring Boot · AWS.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="noise">{children}</body>
    </html>
  )
}
