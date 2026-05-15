import { useState, useEffect } from 'react'
import axios from 'axios'

// ===== التمرين 1: معلومات المادة =====
const Header = ({ name }) => <h2>{name}</h2>

const Part = ({ part }) => (
  <p>{part.name}: {part.exercises} تمرين</p>
)

const Content = ({ parts }) => (
  <div>
    {parts.map(part => <Part key={part.id} part={part} />)}
  </div>
)

const Total = ({ parts }) => {
  const total = parts.reduce((sum, part) => sum + part.exercises, 0)
  return <p><strong>مجموع التمارين: {total}</strong></p>
}

const Course = ({ course }) => (
  <div>
    <Header name={course.name} />
    <Content parts={course.parts} />
    <Total parts={course.parts} />
  </div>
)

// ===== التمرين 2: دليل الهاتف =====
const Filter = ({ value, onChange }) => (
  <div>
    <input value={value} onChange={onChange} placeholder="ابحث..." />
  </div>
)

const PersonForm = ({ onSubmit, name, number, onNameChange, onNumberChange }) => (
  <div>
    <div>الاسم: <input value={name} onChange={onNameChange} /></div>
    <div>الرقم: <input value={number} onChange={onNumberChange} /></div>
    <div><button onClick={onSubmit}>اضافة</button></div>
  </div>
)

const Persons = ({ persons }) => (
  <ul>
    {persons.map(person =>
      <li key={person.id}>{person.name}: {person.number}</li>
    )}
  </ul>
)

// ===== التمرين 3: الدول =====
const CountryDetails = ({ country }) => (
  <div>
    <h2>{country.name.common}</h2>
    <p>العاصمة: {country.capital?.[0]}</p>
    <p>المساحة: {country.area} كم²</p>
    <p>السكان: {country.population?.toLocaleString()}</p>
    <h3>اللغات</h3>
    <ul>
      {Object.values(country.languages || {}).map(lang =>
        <li key={lang}>{lang}</li>
      )}
    </ul>
    <img src={country.flags.png} alt={country.name.common} width="150" />
  </div>
)

// ===== App الرئيسي =====
const App = () => {
  // التمرين 1
  const courses = [
    {
      name: 'تطبيقات تطوير Half Stack',
      id: 1,
      parts: [
        { id: 1, name: 'اساسيات React', exercises: 10 },
        { id: 2, name: 'استخدام props لتمرير البيانات', exercises: 7 },
        { id: 3, name: 'حالة المكون', exercises: 14 },
        { id: 4, name: 'تطبيقات تنقيح React', exercises: 11 }
      ]
    },
    {
      name: 'Node.js',
      id: 2,
      parts: [
        { id: 1, name: 'التوجيه (Routing)', exercises: 3 },
        { id: 2, name: 'الوسائط (Middlewares)', exercises: 7 }
      ]
    }
  ]

  // التمرين 2
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios.get('http://localhost:3001/persons').then(response => {
      setPersons(response.data)
    })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()
    const exists = persons.find(p => p.name === newName)
    if (exists) {
      alert(newName + ' موجود مسبقا في الدليل')
      return
    }
    const personObject = { name: newName, number: newNumber, id: String(persons.length + 1) }
    setPersons(persons.concat(personObject))
    setNewName('')
    setNewNumber('')
  }

  const personsToShow = filter
    ? persons.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
    : persons

  // التمرين 3
  const [countries, setCountries] = useState([])
  const [countryFilter, setCountryFilter] = useState('')

  useEffect(() => {
    axios.get('https://studies.cs.helsinki.fi/restcountries/api/all').then(response => {
      setCountries(response.data)
    })
  }, [])

  const filtered = countries.filter(c =>
    c.name.common.toLowerCase().includes(countryFilter.toLowerCase())
  )

  let content
  if (countryFilter === '') {
    content = <p>ابحث عن دولة...</p>
  } else if (filtered.length > 10) {
    content = <p>الكثير من النتائج، كن اكثر تحديدا</p>
  } else if (filtered.length > 1) {
    content = <ul>{filtered.map(c => <li key={c.cca3}>{c.name.common}</li>)}</ul>
  } else if (filtered.length === 1) {
    content = <CountryDetails country={filtered[0]} />
  } else {
    content = <p>لم يتم العثور على نتائج</p>
  }
  return (
    <div>
      <h1>منهاج الويب</h1>
      {courses.map(course => <Course key={course.id} course={course} />)}

      <hr />
      <h1>دليل الهاتف</h1>
      <Filter value={filter} onChange={(e) => setFilter(e.target.value)} />
      <h2>اضافة جهة اتصال</h2>
      <PersonForm onSubmit={addPerson} name={newName} number={newNumber} onNameChange={(e) => setNewName(e.target.value)} onNumberChange={(e) => setNewNumber(e.target.value)} />
      <h2>الارقام</h2>
      <Persons persons={personsToShow} />

      <hr />
      <h1>معلومات الدول</h1>
      <input value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} placeholder="ابحث عن دولة..." />
      {content}
    </div>
  )
}

export default App