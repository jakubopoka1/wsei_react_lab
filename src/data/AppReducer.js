export default function AppReducer(state, action) {
  switch (action.type) {
    case "check":
      return state.map((person) =>
        person.id === action.id ? { ...person, check: !person.check } : person
      );

    case "rate":
      return state.map((person) => {
        if (person.id === action.id) {
          const current = person.rating || 0;
          const newRating = current < 10 ? current + 1 : 0;
          return { ...person, rating: newRating };
        }
        return person;
      });

    case "delete":
      return state.filter((person) => person.id !== action.id);

    case "add":
      return [...state, action.payload];

    case "edit":
      return state.map((person) =>
        person.id === action.payload.id
          ? { ...person, ...action.payload }
          : person
      );

    default:
      return state;
  }
}
