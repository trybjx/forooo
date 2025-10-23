import ThreadView from '../ThreadView'

export default function ThreadViewExample() {
  const mockThread = {
    id: '1',
    boardCode: 'gen',
    title: '¿Cuál es tu película favorita?',
    content: 'Quiero saber qué películas les gustan. A mí me encanta Inception, es una obra maestra del cine moderno. Christopher Nolan realmente superó las expectativas con esta película. La trama, los efectos visuales, la música... todo es perfecto.\n\n¿Ustedes qué opinan? ¿Cuál es su película favorita y por qué?',
    timestamp: new Date(Date.now() - 3600000),
    replies: [
      {
        id: 'r1',
        content: 'Totalmente de acuerdo, Inception es increíble. El final me dejó pensando durante días.',
        timestamp: new Date(Date.now() - 3000000),
      },
      {
        id: 'r2',
        content: 'A mí me gusta más Interstellar del mismo director. La escena del tiempo es épica.',
        timestamp: new Date(Date.now() - 2400000),
      },
      {
        id: 'r3',
        content: 'Inception está bien pero creo que The Matrix es superior en cuanto a películas de ciencia ficción.',
        timestamp: new Date(Date.now() - 1800000),
      },
    ],
  };

  return <ThreadView thread={mockThread} onReply={(data) => console.log('Reply:', data)} />
}
