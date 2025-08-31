function viewProject(projectId) {
  switch (projectId) {
    case 1:
      alert('You are viewing Project 1: Web Design.');
      break;
    case 2:
      alert('You are viewing Project 2: JavaScript Game.');
      break;
    default:
      alert('No project selected.');
  }
}