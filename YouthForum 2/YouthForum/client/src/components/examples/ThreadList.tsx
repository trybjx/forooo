import ThreadList from '../ThreadList'

export default function ThreadListExample() {
  const mockThreads = [
    {
      id: '1',
      boardCode: 'gen',
      title: '¿Cuál es tu película favorita?',
      content: 'Quiero saber qué películas les gustan. A mí me encanta Inception.',
      replyCount: 42,
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '2',
      boardCode: 'gen',
      title: 'Recomendaciones de música',
      content: 'Estoy buscando nueva música para escuchar. ¿Qué me recomiendan?',
      replyCount: 28,
      timestamp: new Date(Date.now() - 7200000),
    },
  ];

  return <ThreadList threads={mockThreads} />
}
