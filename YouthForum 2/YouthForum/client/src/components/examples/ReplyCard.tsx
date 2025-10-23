import ReplyCard from '../ReplyCard'

export default function ReplyCardExample() {
  const mockReply = {
    id: '1',
    content: 'Totalmente de acuerdo, Inception es increíble. El final me dejó pensando durante días.',
    timestamp: new Date(Date.now() - 1800000),
  };

  return <ReplyCard reply={mockReply} number={1} />
}
