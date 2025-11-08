const env = require("dotenv").config()
const Flexbot = require("./app/Flexbot")

const token = process.env.TELEGRAM_TOKEN
const options = {
    polling: true
}

const flexbot = new Flexbot(token, options)

const main = () => {
    flexbot.getSticker()
    flexbot.getGreeting()
    flexbot.getQuote()
    flexbot.getNews()
    flexbot.getQuake()
    flexbot.getHelp()
    console.log('feature ready')
}

main()
console.log('Flexbot is ready!')