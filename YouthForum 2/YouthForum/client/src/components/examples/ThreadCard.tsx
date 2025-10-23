import ThreadCard from '../ThreadCard'

export default function ThreadCardExample() {
  const mockThread = {
    id: '1',
    boardCode: 'gen',
    title: '¿Cuál es tu película favorita?',
    content: 'Quiero saber qué películas les gustan. A mí me encanta Inception, es una obra maestra del cine moderno. ¿Ustedes qué opinan?',
    replyCount: 42,
    timestamp: new Date(Date.now() - 3600000),
  };

  return <ThreadCard thread={mockThread} />
}
