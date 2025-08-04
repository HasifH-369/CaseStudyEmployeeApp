const express = require('express');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

let data = [
  { id: 1, EmployeeName: "Muhammad Ali Akbar Al Jinna Makthum", EmployeeDesignation: "CEO", EmployeeLocation: "Saudi Arabia", Salary: 9000000 },
  { id: 2, EmployeeName: "Hamdan bin Mohammed Al Maktoum", EmployeeDesignation: "CFO", EmployeeLocation: "Saudi Arabia", Salary: 9200000 },
  { id: 3, EmployeeName: "Sultan bin Muhammad Al-Qasimi", EmployeeDesignation: "CMO", EmployeeLocation: "Saudi Arabia", Salary: 7500000 },
  { id: 4, EmployeeName: "Saud bin Saqr Al Qasimi", EmployeeDesignation: "COO", EmployeeLocation: "Saudi Arabia", Salary: 8400000 },
  { id: 5, EmployeeName: "Khalifa bin Zayed Al Nahyan", EmployeeDesignation: "CIO", EmployeeLocation: "Saudi Arabia", Salary: 7500000 },
  { id: 6, EmployeeName: "Abdullah bin Zayed Al Nahyan", EmployeeDesignation: "CTO", EmployeeLocation: "Saudi Arabia", Salary: 9500000 }
];

function employeeroutes(nav) {
  router.get('/', (req, res) => {
    res.render("home", {
      title: 'EJS',
      data,
      nav
    });
  });
  router.get('/form', (req, res) => {
    res.render("addemployee", {
      title: "Add Employee",
      nav,
      employee: null,
      index: null
    });
  });
  router.get('/edit/:index', (req, res) => {
    const index = parseInt(req.params.index);
    res.render("addemployee", {
      title: "Edit Employee",
      nav,
      employee: data[index],
      index
    });
  });
  router.post('/add', (req, res) => {
    data.push(req.body);
    res.redirect('/basic');
  });
  router.post('/update/:index', (req, res) => {
    const index = parseInt(req.params.index);
    if (data[index]) {
      data[index].name = req.body.name;
      data[index].designation = req.body.designation;
      data[index].place = req.body.place;
      data[index].salary = req.body.salary;
    }
    res.redirect('/basic');
  });
  router.post('/delete/:index', (req, res) => {
    const i = parseInt(req.params.index);
    data.splice(i, 1);
    res.redirect('/basic');
  });

  return router;
}

module.exports = employeeroutes;
