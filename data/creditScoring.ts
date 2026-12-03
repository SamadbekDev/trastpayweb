/** Questions and points of the credit scoring (/kredity/scoring), from the old trustbank.uz. Labels are keys of PAGES_DICT. */
export const SCORING_FIELDS_RU = [
  {
    id: "age",
    label: "Возраст",
    options: [
      { label: "18–25 лет", pts: 10 },
      { label: "25–40 лет", pts: 18 },
      { label: "40–60 лет", pts: 16 },
      { label: "60 и старше", pts: 8 },
    ],
  },
  {
    id: "propiska",
    label: "Постоянная прописка в г. Ташкенте",
    options: [
      { label: "Есть", pts: 10 },
      { label: "Нет", pts: 6 },
    ],
  },
  {
    id: "family",
    label: "Семейное положение",
    options: [
      { label: "Женат / замужем", pts: 10 },
      { label: "Холост / не замужем", pts: 7 },
      { label: "Разведён / разведена", pts: 6 },
    ],
  },
  {
    id: "dependents",
    label: "Количество иждивенцев",
    options: [
      { label: "Отсутствует", pts: 10 },
      { label: "До 2-х", pts: 8 },
      { label: "До 4-х", pts: 5 },
      { label: "Свыше 4-х", pts: 3 },
    ],
  },
  {
    id: "workplace",
    label: "Место работы",
    options: [
      { label: "Бюджетная организация", pts: 14 },
      { label: "Фирма (малый и средний бизнес)", pts: 12 },
      { label: "Предприниматель / самозанятый", pts: 10 },
      { label: "Прочее", pts: 6 },
    ],
  },
  {
    id: "tenure",
    label: "Стаж на последнем месте работы",
    options: [
      { label: "Свыше 5 лет", pts: 14 },
      { label: "От 3 до 5 лет", pts: 12 },
      { label: "От 1 года до 3 лет", pts: 9 },
      { label: "До 1 года", pts: 4 },
    ],
  },
  {
    id: "position",
    label: "Занимаемая должность",
    options: [
      { label: "Руководитель", pts: 10 },
      { label: "Начальник отдела", pts: 8 },
      { label: "Специалист", pts: 6 },
      { label: "Другое", pts: 4 },
    ],
  },
  {
    id: "totalExp",
    label: "Общий стаж по трудовому договору",
    options: [
      { label: "Свыше 5 лет", pts: 10 },
      { label: "От 3 до 5 лет", pts: 8 },
      { label: "От 1 года до 3 лет", pts: 6 },
      { label: "До 1 года", pts: 3 },
    ],
  },
  {
    id: "extraIncome",
    label: "Дополнительный доход",
    options: [
      { label: "Есть подтверждённый доход", pts: 8 },
      { label: "Отсутствует", pts: 2 },
    ],
  },
  {
    id: "salary",
    label: "Среднемесячная заработная плата",
    options: [
      { label: "Свыше 3 000 000 сум", pts: 24 },
      { label: "До 3 000 000 сум", pts: 18 },
      { label: "До 2 000 000 сум", pts: 12 },
      { label: "До 1 000 000 сум", pts: 6 },
    ],
  },
];
