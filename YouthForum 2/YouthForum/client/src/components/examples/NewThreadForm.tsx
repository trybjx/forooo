import NewThreadForm from '../NewThreadForm'

export default function NewThreadFormExample() {
  return (
    <NewThreadForm 
      boardCode="gen" 
      onSubmit={(data) => console.log('Thread submitted:', data)}
    />
  )
}
