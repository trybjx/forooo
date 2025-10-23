import ReplyForm from '../ReplyForm'

export default function ReplyFormExample() {
  return (
    <ReplyForm 
      threadId="1" 
      onSubmit={(data) => console.log('Reply submitted:', data)}
    />
  )
}
