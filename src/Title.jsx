import TitleItem from './TitleItem'

function Title({ titles, showModal }) {
  return (
    <div>
      {titles.map(title => (
        <TitleItem key={title.id} title={title} showModal={showModal} />
      ))}
    </div>
  )
}

export default Title
