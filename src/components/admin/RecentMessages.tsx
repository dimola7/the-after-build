import Link from 'next/link'
import type { Payload } from 'payload'

const MESSAGE_COUNT = 5
const MESSAGES_PATH = '/admin/collections/contact-submissions'

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' })

export async function RecentMessages({ payload }: { payload: Payload }) {
  const { docs: messages } = await payload.find({
    collection: 'contact-submissions',
    sort: '-createdAt',
    limit: MESSAGE_COUNT,
    depth: 0,
  })

  return (
    <section className="admin-card">
      <h2>Recent messages</h2>
      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        <ul>
          {messages.map((message) => (
            <li key={message.id}>
              <Link href={`${MESSAGES_PATH}/${message.id}`}>{message.name}</Link>
              <time dateTime={message.createdAt}>
                {dateFormat.format(new Date(message.createdAt))}
              </time>
            </li>
          ))}
        </ul>
      )}
      <Link href={MESSAGES_PATH}>All messages</Link>
    </section>
  )
}
