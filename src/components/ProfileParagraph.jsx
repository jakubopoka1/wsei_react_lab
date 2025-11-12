function ProfileParagraph({ label, title }) {
  return (
    <div className="mb-3">
      <strong className="d-block text-secondary">{label}:</strong>
      <p className="mb-0 fs-5 text-dark">{title}</p>
    </div>
  );
}

export default ProfileParagraph;
