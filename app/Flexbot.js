const TelegramBot = require("node-telegram-bot-api")
const commands = require("../libs/command")
const { helpTextMessage } = require("../libs/constant")

class Flexbot extends TelegramBot {
    constructor(token, options) {
        super(token, options)
        this.on("message", (data) => {
            console.log(`Invalid Command Executed by ${data.from.username} => ${data.text}`)
            const isInCommand = Object.values(commands).some(keyword => keyword.test(data.text))
            if(!isInCommand) {
                this.sendMessage(data.from.id, "Mohon maaf command tidak tersedia", {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                {
                                    text: "Panduan Pengguna",
                                    callback_data: "go_to_help"
                                }
                            ]
                        ]
                    }
                })
            }
        })
        this.on("callback_query", (callback) => {
            const callbackName = callback.data
            if(callbackName == "go_to_help") {
                this.sendMessage(callback.from.id, helpTextMessage)
            }
        })
    }
    getSticker() {
        this.on("sticker", (data) => {
            this.sendMessage(data.from.id, data.sticker.emoji)
        })
    }
    getGreeting() {
        this.onText(commands.greeting, (data) => {
            this.sendMessage(data.from.id, "Halo juga!")
        })
    }
    getQuote() {
        this.onText(commands.quote, async (data) => {
            //ambil data dari Internet
            const quotesEndpoint = "https://api.kanye.rest/"
            const apiCALL = await fetch(quotesEndpoint)
            const { quote } = await apiCALL.json()
            this.sendMessage(data.from.id, quote)
        })
    }
    getNews() {
        this.onText(commands.news, async (data) => {
            const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia"
            this.sendMessage(data.from.id, "Tunggu satu detik gengs..")
            try {
                const apiCALL = await fetch(newsEndpoint)
                const response = await apiCALL.json()
                const maxNews = 2
                for (let i = 0; i < 2; i++) {
                    const news = response.posts[i]
                    const {title, image, headline} = news
                    this.sendPhoto(data.from.id, image, { caption: `Judul: ${title}
                    \n\nHeadline: ${headline}` })
                }
                    console.log(response)
            } catch (error) {
                console.error(error)
            }
        })
    }
    getQuake() {
        const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"

        try {
            this.onText(commands.quake, async (data) => {
                const apiCALL = await fetch(quakeEndpoint)
                const response = await apiCALL.json()
                const {gempa} = response.Infogempa
                const { Wilayah, Magnitude, Tanggal, Jam, Kedalaman, Shakemap } = gempa

                const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap

                this.sendPhoto(data.from.id, imgSourceUrl, {caption: `Info gempa terbaru ${Tanggal} / ${Jam}:\n\nWilayah:    ${Wilayah}\nBesaran:    ${Magnitude} SR\nDasar:      ${Kedalaman}\n\n`
                })
            })
        } catch (error){
            console.error(error)
        }
    }
    getHelp() {
        this.onText(commands.help, async(data) => {
            this.sendMessage(data.from.id, helpTextMessage)
        })
    }
}

module.exports = Flexbot