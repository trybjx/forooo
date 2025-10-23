import BoardSelector from '../BoardSelector'

export default function BoardSelectorExample() {
  const mockBoards = [
    { id: '1', code: 'gen', name: 'General', description: 'Discusión general' },
    { id: '2', code: 'dep', name: 'Deportes', description: 'Todo sobre deportes' },
    { id: '3', code: 'mus', name: 'Música', description: 'Comparte y discute música' },
    { id: '4', code: 'tec', name: 'Tecnología', description: 'Gadgets y tech' },
  ];

  return <BoardSelector boards={mockBoards} />
}
