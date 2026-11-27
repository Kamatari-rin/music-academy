import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../', import.meta.url))
const categories = {
 '01-music-basics':'Основы музыки','02-notation':'Нотная грамота','03-rhythm':'Ритм и метр','04-solfeggio':'Сольфеджио','05-ear-training':'Развитие слуха','06-choir':'Хоровое пение','07-vocal':'Вокал','08-glossary':'Словарь'
}
const sidebar = Object.entries(categories).flatMap(([dir,text]) => {
 let files; try { files = readdirSync(root + dir).filter(f => f.endsWith('.md')).sort() } catch { return [] }
 const items = files.map(f => {
 const source = readFileSync(root + dir + '/' + f,'utf8')
 const title = source.match(/^# (.+)$/m)?.[1] || f
 return {text:title,link:'/'+dir+'/'+f.slice(0,-3)}
 })
 return items.length ? [{text,items}] : []
})
export default defineConfig({
 lang:'ru-RU',title:'Моя музыкальная школа',description:'Музыкальная грамота, сольфеджио и хор с нуля',
 base: process.env.SITE_BASE || '/music-academy/',
 cleanUrls:false,
 themeConfig:{nav:[{text:'Главная',link:'/'},{text:'Учебник',link:'/01-music-basics/tones-and-semitones'}],sidebar,search:{provider:'local',options:{locales:{root:{translations:{button:{buttonText:'Поиск',buttonAriaLabel:'Поиск'},modal:{noResultsText:'Ничего не найдено',resetButtonTitle:'Очистить',footer:{selectText:'выбрать',navigateText:'перейти',closeText:'закрыть'}}}}}}},outline:{label:'В этой главе',level:[2,3]},docFooter:{prev:'Предыдущая глава',next:'Следующая глава'},darkModeSwitchLabel:'Оформление',sidebarMenuLabel:'Содержание',returnToTopLabel:'Наверх',footer:{message:'Музыка с нуля — теория и практика'}},
})
