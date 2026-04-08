function MemberCard({ member, isSelected, onClick }) {
  return (
    <div
      className={`member-card ${isSelected ? "selected" : ""}`}
      onClick={onClick}
    >
      <h3>{member.name}</h3>
      <p>{member.role}</p>
      <span className="member-id">{member.id}</span>
    </div>
  );
}

export default MemberCard;
