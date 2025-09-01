const express = require('express');
const bodyPaser = require('body-parser')

const app = express();
app.use(bodyPaser.urlencoded({extended: true}))


const port = 3000;

app.get('/', (req, res) => {
    //IF want to send the entire html file, you use sendfile
    //go to API reference in node express and check, theirs a lot of package
  res.sendFile(__dirname + '/index.html')
});


app.post('/', function(req, res){

    var num1 =Number (req.body.num1);
    var num2 =Number (req.body.num2);

     var result =num1 + num2

    res.send('the result of the calculation' + result)
    res.send('thanks for postingc')
})

app.get('/bmiCalculator', function(req, res){
    res.sendFile(__dirname + '/bmiCalculator.html')
})

app.post('/bmiCalculator', function(req, res){

    var weight = parseFloat(req.body.weight)
    var height = parseFloat(req.body.height)

    var bmi = weight / (height * height)

    res.send('your BMI is' + bmi)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



