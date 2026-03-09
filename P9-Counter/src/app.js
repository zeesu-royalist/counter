const express = require('express')
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h2> Wellcome to counter app </h2>
        <p id='count'></p>
        <button onclick='addCount()'>Add Count</button>

        <script>
            let count = 0;
            function addCount() {
                count = count + 1;
                document.getElementById('count').innerText = count
            }
        </script>
    `)
})

module.exports = app