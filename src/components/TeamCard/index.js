// Write your code here
import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, teamImageUrl, name} = teamDetails

  return (
    <li className="item">
      <Link to={`/team-matches/${id}`} className="link">
        <img className="ipl-item-logo" src={teamImageUrl} alt={name} />
        <p className="item-name">{name}</p>
      </Link>
    </li>
  )
}
export default TeamCard
