<template>
  <main class="main-container main-light" id="main-container">

    <div class="hero-section">
      <h1 class="page-title">SMASH ZULIA GAMES</h1>
      <h2 class="page-sub-title">Historial de partidas de torneos de Smash Zulia</h2>
      <h3 class="page-title-details"> Busca sets de torneo que se hayan grabado o transmitido</h3>
    </div>

    <div class="filters">

      <div class="filter-left">
        <IftaLabel>
          <AutoComplete v-model="filters.pOne" dropdown optionLabel="name" :suggestions="filteredPlayers" inputId="player1" @complete="suggestPlayer"/>
          <label for="player1">Jugador 1</label>
        </IftaLabel>
        <IftaLabel>
          <AutoComplete v-model="filters.cOne" dropdown optionLabel="display" :suggestions="filteredCharacters" inputId="character1" @complete="suggestCharacter"/>
          <label for="character1">Personaje 1</label>
        </IftaLabel>
      </div>

      <div class="filter-middle">
        <IftaLabel>
          <AutoComplete v-model="filters.tournament" dropdown optionLabel="name" :suggestions="filteredTournaments" inputId="tournament" @complete="suggestTournament"/>
          <label for="tournament">Torneo</label>
        </IftaLabel>

        <IftaLabel v-if="false">
          <DatePicker v-model="filters.sDate" class="date-picker" inputId="date"/>
          <label for="date">Fecha</label>
        </IftaLabel>

        <div class="extra-filters">
          
          

          <div class="extra-filter">
            <Checkbox v-model="extraFilters.bo3" binary name="bo3" inputId="bo3" @change="extraFilters.bo5 = false"/>
            <label class="extra-label" for="bo3">Bo3</label>
            
            <Checkbox v-model="extraFilters.bo5" binary name="bo5" inputId="bo5" @change="extraFilters.bo3 = false"/>
            <label class="extra-label" for="bo5">Bo5</label>
          </div>

          <div class="extra-filter">
            <Checkbox v-model="extraFilters.top16" binary name="top16" @change="extraFilters.top8 = false"/>
            <label class="extra-label" for="top16">Top16</label>

            <Checkbox v-model="extraFilters.top8" binary name="top8" @change="extraFilters.top16 = false"/>
            <label class="extra-label" for="top8">Top8</label>
          </div>
        

        </div>
      
      </div>

      <div class="filter-right">
        <IftaLabel>
          <AutoComplete v-model="filters.pTwo" dropdown optionLabel="name" :suggestions="filteredPlayers" inputId="player2" @complete="suggestPlayer"/>
          <label for="player2">Jugador 2</label>
        </IftaLabel>
        <IftaLabel>
          <AutoComplete v-model="filters.cTwo" dropdown optionLabel="display" :suggestions="filteredCharacters" inputId="character2" @complete="suggestCharacter"/>
          <label for="character2">Personaje 2</label>
        </IftaLabel>
      </div>

    </div>

    <Button class="set-search" label="Buscar" @click="querySearch(filters)" />

    <Paginator class="table-paginator" v-model:first="page" :rows="10" :totalRecords="listItems.length"></Paginator>
    <DataView :value="showList" class="table">
      <template #list="slotProps">
        <div class="table-list">

            <div class="list-item flex" v-for="(item, index) in slotProps.items" :key="index">

              <div class="item-left">
                <div class="p1-name player-name" v-tooltip.top="`${item.pOne.toUpperCase()}`">{{ (item.pOne).toUpperCase() }}</div>
                
                <div class="character-image-section">
                  <template v-if="item.csOne">
                    <div class="character-filler" v-if="item.csOne.length > 1">
                      <template v-for="(char, index) in item.csOne" :key="index">
                        <div v-if="index > 0">
                          <img :src="`https://8neon8.github.io/smash-zulia-games/img/${char}.webp`" loading="lazy" class="character-fill-image">
                        </div>
                      </template>
                    </div>
                  </template>
                  <img :src="`https://8neon8.github.io/smash-zulia-games/img/${item.cOne}.webp`" loading="lazy" class="p1-character character-image" :class="item.sOne > item.sTwo ? 'winner-char' : 'loser-char'">
                </div>

              </div>


              <div class="item-middle">
                <div style="text-align: left;">
                  <div class="tournament-name">
                    {{ item.tournament.toUpperCase() }}
                  </div>
                  <div class="tournament-date">
                    {{ item.date }}
                  </div>
                  <div class="bracket-step">
                    {{ item.bracket?.toUpperCase() }}
                  </div>
                </div>
                <div style="text-align: right;">
                  <div class="set-score">
                    <span :class="item.sOne > item.sTwo ? 'winner-char' : 'loser-char'">{{ item.sOne }}</span> - <span :class="item.sTwo > item.sOne ? 'winner-char' : 'loser-char'">{{ item.sTwo }}</span>
                  </div>
                  <div class="set-link">
                    <a :href="item.link" target="_blank">Video Link</a>
                  </div>
                  
                  <Button class="set-details" label="Detalles" @click="visible = true, selectedSet = item" />
                </div>
              </div>

              <div class="item-right">
                <div class="p2-name player-name" v-tooltip.top="`${item.pTwo.toUpperCase()}`">{{ (item.pTwo).toUpperCase() }}</div>
                
                <div class="character-image-section">
                  <img :src="`https://8neon8.github.io/smash-zulia-games/img/${item.cTwo}.webp`" loading="lazy" class="p2-character character-image" :class="item.sTwo > item.sOne ? 'winner-char' : 'loser-char'">
                  <template v-if="item.csTwo">
                    <div class="character-filler" v-if="item.csTwo.length > 1">
                      <template v-for="(char, index) in item.csTwo" :key="index">
                        <div v-if="index > 1">
                          <img :src="`https://8neon8.github.io/smash-zulia-games/img/${char}.webp`" loading="lazy" class="character-fill-image">
                        </div>
                      </template>
                    </div>
                  </template>
                </div>


              </div>
            </div>
        </div>
      </template>
    </DataView>
    <Paginator class="table-paginator" v-model:first="page" :rows="10" :totalRecords="listItems.length"></Paginator>
  </main>
  <!-- <div class="card flex justify-center">
    <Button label="Verify" />
  </div> -->
 
  <Dialog v-model:visible="visible" modal header="Detalles del Set" class="detail-dialog">

    <div class="dialog-content">
      
      <div class="player-display">
  
        <div class="display-left">
          <h2 class="display-name">
            {{ selectedSet.pOne.toUpperCase() }}
          </h2>
  
          <img :src="`https://8neon8.github.io/smash-zulia-games/img/${selectedSet.cOne}.webp`" loading="lazy" alt="" class="display-character" :class="` ${selectedSet.sOne > selectedSet.sTwo ? 'winner-char':'loser-char'}`">
          
  
          <div class="display-fill-chars" v-if="selectedSet.csOne && selectedSet.csOne.length>1">
            <template v-for="(char, index) in selectedSet.csOne" :key="index">
              <img v-if="index != 0" :src="`https://8neon8.github.io/smash-zulia-games/img/${char}.webp`" loading="lazy" width="50px">
            </template>
          </div>
        </div>
  
        <div class="display-bracket-details">
  
          <div class="display-bracket">
            {{ selectedSet.bracket?.toUpperCase() }}
          </div>
  
          <div class="display-score">
            {{ selectedSet.sOne }} - {{ selectedSet.sTwo }}
          </div>
          
        </div>
  
  
        <div class="display-right">
          <h2 class="display-name">
            {{ selectedSet.pTwo.toUpperCase() }}
          </h2>
  
          <img :src="`https://8neon8.github.io/smash-zulia-games/img/${selectedSet.cTwo}.webp`" loading="lazy" alt="" class="display-character" :class="` ${selectedSet.sTwo > selectedSet.sOne ? 'winner-char':'loser-char'}`">
  
          <div class="display-fill-chars" v-if="selectedSet.csTwo && selectedSet.csTwo.length > 1">
            <template v-for="(char, index) in selectedSet.scTwo" :key="index">
              <img :src="`https://8neon8.github.io/smash-zulia-games/img/${char}.webp`" loading="lazy" class="character-fill-image">
            </template>
          </div>
        </div>
  
      </div>
  
      <div class="display-timeline">
        <template v-for="(match, index) in selectedSet.pro" :key="index">
          <div class="timeline-item">
            <div class="timeline-opposite">
              <span class="timeline-opposite-text">{{match.stage.toUpperCase()}}</span>
              <br>
              <img :src="`/stages/${match.stage}.webp`" class="timeline-img">
            </div>
            <div class="timeline-content">
                <div class="timeline-match">
                  <img :src="`https://8neon8.github.io/smash-zulia-games/img/${match.chars[0]}.webp`" loading="lazy" width="40px" :class="` ${match.result == 'p1' ? 'match-winner':'match-loser'}`">
                </div> 
                <div class="timeline-match">
                  <img :src="`https://8neon8.github.io/smash-zulia-games/img/${match.chars[1]}.webp`" loading="lazy" width="40px" :class="` ${match.result == 'p2' ? 'match-winner':'match-loser'}`"> 
                </div>
              </div>
            </div>
        </template>
      </div>
  
      <div class="display-video" v-if="selectedSet.embed">
        <iframe width="570" height="320" controls :src="selectedSet.embed" frameborder="0" allow="accelerometer; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>

    </div>
  </Dialog>

  <Toast />

</template>

<script>
  import {format} from 'date-fns'

  export default {
    name: 'LandingView',
    data() {
      return {
        apiBaseUrl:'http://localhost:3000',
        isDarkMode: false,
        looseText: "Busca partidas de un jugador/personaje sin importar posicion.\n\nEj: solo se coloca jugador 1, se buscara partidas donde ese jugador aparece, sin importar si esta como jugador 2; O si se colocan ambos, pueden estar en lugares opuestos.",
        listItems:[
          {
            id: 0,
            pOne: 'novanova',
            cOne:'plant',
            sOne:2,
            pTwo: 'kamuiz',
            cTwo:'pythra',
            sTwo:0,
            tournament:'rest: summer party',
            date:'2025-08-31',
            bracket:'pools',
            link:'https://youtube.com/live/O4-b4DExKts?si=mGj8dWjZLHaBzMTe&t=1110',
            embed:'https://www.youtube.com/embed/O4-b4DExKts?si=dnyoLpePL5GapL0_&amp;start=1110',
            csOne:["plant"],
            csTwo:["pythra"],
            pro:[
              {
                stage:'battlefield',
                chars:['plant','pythra'],
                result:'p1'
              },
              {
                stage:'battlefield',
                chars:['plant','pythra'],
                result:'p1'
              },
            ],
          },
        ],
        originalSetsList:[],
        visible: false,
        page: 1,
        filters:{
          pOne: null,
          cOne: null,
          pTwo: null,
          cTwo: null,
          tournament: null,
        },
        suggestions:{
          players: [],
          characters: ['',
          {
            code:'mario',
            display:'Mario'
          },
          'dk','link','samus','dsamus','yoshi','kirby','fox','pikachu','luigi','ness','cf','jigglypuff','peach','daisy',{
            code:'bowser',
            display:'Bowser'
          },'ics','sheik','zelda','drmario','pichu','falco','marth','lucina','yink','ganondorf','mewtwo','roy','chrom','gnw','mk','pit','dpit','zss','wario',{
            code: 'snake',
            display: 'Snake'
          },'ike','pt','ddk','lucas','sonic','ddd','olimar','lucario','rob','tink','wolf','villager','megaman','wiifit','rosalina','lmac','greninja','mfighter','mgunner','msword','palutena','pac-man','robin','shulk','jr','duckhunt','ryu','ken','cloud','corrin','bayonetta','inkling','ridley','simon','ritcher','kkrool','isabelle','incineroar','plant','joker','hero','bnk','terry','byleth','minmin','steve','sephiroth','pythra','kazuya','sora'],
          tournaments: []
        },
        filteredPlayers: null,
        filteredCharacters: null,
        filteredTournaments: null,
        selectedSet: null,
        regex: /[a-zA-Z]/g,
        extraFilters:{
          bo3:false,
          bo5:false,
          top8:false,
          top16:false
        },
        testcheck: false
      }
    },
    computed:{
      showList(){
        let cutList = []

        let endFirstPage = this.page * 10

        let endNotFirstPage = this.page + 10

        if (this.page == 1) {
          cutList = this.listItems.slice(0, endFirstPage)
        }else cutList = this.listItems.slice(this.page, endNotFirstPage)

        return cutList
      },
    },
    methods: {
      sendToast(severity,summary,detail,life) {
        this.$toast.add({ severity: severity, summary: summary, detail: detail, life: life });
      },
      async testdb(){

        let apiurl = 'http://localhost:3000/dbtest'

        let req = await fetch(apiurl)

        if(!req.ok){
          console.log('ERROR ON URL / API REQUEST');
        }else{
          let res = await req.json()
          console.log(res);
        }

        console.log('wah');
      },
      async getPlayers(){

        let reqUrl = `${this.apiBaseUrl}/players`
        let req = await fetch(reqUrl)

        if(!req.ok){
          //! set a toast service to send errors to the user
          console.log('ERROR GETTING PLAYERS FROM API RETRYING IN 5 SECONDS...');
          setTimeout(() => {
            this.apiGetPlayers()
          }, 5000);
        }else{
          let res = await req.json()
          this.suggestions.players = (Array.from(res.rows)).map((playerArray) => {
            return {
              id: playerArray[0],
              name: playerArray[1].toUpperCase()
            }
          })
        }
      },
      async getTournaments(){

        let reqUrl = `${this.apiBaseUrl}/tournaments`
        let req = await fetch(reqUrl)

        if(!req.ok){
          //! set a toast service to send errors to the user
          console.log('ERROR GETTING TOURNAMENTS FROM API RETRYING IN 5 SECONDS...');
          setTimeout(() => {
            this.apiGetTournaments()
          }, 5000);
        }else{
          let res = await req.json()
          this.suggestions.tournaments = (Array.from(res.rows)).map((tourneyArray) => {
            return {
              id: tourneyArray[0],
              name: tourneyArray[1].toUpperCase()
            }
          })
        }
      },
      suggestPlayer(event) {
        setTimeout(() => {
          if (event.query.trim().length == 0) {
            this.filteredPlayers = [...this.suggestions.players];
          } else {
            this.filteredPlayers = this.suggestions.players.filter((player) => {
              return player.name.toLowerCase().includes(event.query.toLowerCase());
            });
          }
        }, 50);
      },
      suggestTournament(event) {
        setTimeout(() => {
          if (event.query.trim().length == 0) {
            this.filteredTournaments = [...this.suggestions.tournaments];
          } else {
            this.filteredTournaments = this.suggestions.tournaments.filter((tournament) => {
              return tournament.name.toLowerCase().includes(event.query.toLowerCase());
            });
          }
        }, 50);
      },
      suggestCharacter(event){
        setTimeout(() => {
          if (event.query.trim().length == 0) {
            this.filteredCharacters = [...this.suggestions.characters];
          } else {
            this.filteredCharacters = this.suggestions.characters.filter((character) => {
              return character.toLowerCase().includes(event.query.toLowerCase());
            });
          }
        }, 50);
      },
      async querySearch(filters){
        let baseReqUrl = 'http://localhost:3000/search?'
        
        let prevCheck = 0

        for (const filter in filters) {
          
          let value = filters[filter];

          if(!value) continue
          if(value && !this.regex.test(value) && filter != 'looseSearch') continue

          switch (filter) {
            case 'pOne':
              baseReqUrl += `pOne=${value.id}`, prevCheck ++
              break;
            case 'pTwo':
              baseReqUrl += `${prevCheck > 0 ? '&' : ''}pTwo=${value.id}`, prevCheck ++
              break;
            case 'cOne':
              baseReqUrl += `${prevCheck > 0 ? '&' : ''}cOne=${value.code}`, prevCheck ++
              break;
            case 'cTwo':
              baseReqUrl += `${prevCheck > 0 ? '&' : ''}cTwo=${value.code}`, prevCheck ++
              break;
            case 'tournament':
              baseReqUrl += `${prevCheck > 0 ? '&' : ''}tournament=${value.id}`, prevCheck ++
              break;
            case 'sDate':
              baseReqUrl += `${prevCheck > 0 ? '&' : ''}date=${format(value, 'yyyy-MM-dd')}`, prevCheck ++
              break;
            case 'looseSearch':
              baseReqUrl += `${prevCheck > 0 ? '&' : ''}looseSearch=${value}`, prevCheck ++
              break;
            default:
              break;
          }
        }

        let req = await fetch(baseReqUrl)

        if(!req.ok){
          //! set toast service to send errors to the user
          console.log('ERROR GETTING SETS FROM API');
        }else{
          let res = await req.json()
          
          this.listItems = []

          if(res.rows.length>0){
            for (let i = 0; i < res.rows.length; i++) {
  
              let entry = new Map()
  
              for (let j = 0; j < res.columns.length; j++) {
  
                entry.set(res.columns[j], res.rows[i][j]) 
                
              }
  
              entry = Object.fromEntries(entry)
  
  
  
              //! THIS CAN'T WORK PROPERLY, REVERT TO REQUIRED EMBED LINK INPUT IN SETS DB
              if(('embed' in entry) == false){
                entry = {...entry, embed: null}
    
                if (entry.link.includes('live')) {
                  entry.embed = entry.link.replace('live','embed')
                }
    
                if (entry.link.includes('.be/')) {
                  entry.embed = entry.link.replace('youtu.be','youtube.com/embed/')  //split('.be/').join('.be/embed/')
                }
              }
              //! THIS CAN'T WORK PROPERLY, REVERT TO REQUIRED EMBED LINK INPUT IN SETS DB
              
              this.listItems.push(entry)
            }
          }else console.log('send toast that no match was found with specified parameters');
          console.log(this.listItems);
        }
      },
    },
    watch:{
      page(newPage, oldPage){
        //console.log(newPage, oldPage);
      },
      cutList(){
        console.log(this.cutList);
      },
      selectedSet(newValue, oldValue){
        console.log(newValue);
      },
    },
    created(){
      
    },
    mounted(){
      this.getPlayers()
      //this.getTournaments()
    },
  }

</script>

<style>

  .main-container{
    min-height: fit-content;
    height: calc(99.2vh - 2.5rem);
    background-color: #1D1D1D;
  }

  .main-dark{
    background-color: var(--p-surface-700);
  }

  /*.main-light{
    background-color: var(--p-madison-700);
  }*/
  
  .hero-section{
    height: fit-content;
    padding: 1rem;
    color: var(--p-whisper)
  }

  .page-title,.page-sub-title,.page-title-details{
    margin: 0;
  }

  .page-title{
    font-size: 4rem;
  }

  .page-title-details{
    font-weight: 400;
    text-decoration: underline;
    margin: 1.5rem 0;
  }

  .filters{
    display: flex;
    justify-content: space-around;
    gap: 0.5rem;
    padding: 1rem 0.5rem;
    width: 70%;
    max-width: 80rem;
    justify-self: center;
    background-color: var(--p-madison-700);
    border-radius: 15px;
    border: 1px solid #efefef;
  }

  .filter-left, .filter-middle, .filter-right{
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
    width: 33%;
    justify-content: left;
  }

  .extra-filters{
    display: flex;
    align-items: center;
    justify-content: space-around;
    gap: 0.2rem
  }

  .extra-filter{
    background-color: #1d1d1d;
    align-items: center;
    display: flex;
    padding:0.5rem;
    border-radius: 6px;
    gap: 0.2rem;
  }

  .table{
    padding: 1rem 0;
    justify-self: center;
    width: 70%;
  }

  .list-item{
    display: flex;
    justify-content: space-around;
    background-color: var(--p-madison-700);
    /*border-top: 2px solid var(--p-madison-600);;*/
    border-top: 1px solid #efefef;
    color: var(--p-whisper);
    padding: 0.5rem 0;
  }

  .item-left, .item-right{
    min-width: fit-contents;
    background-color: var(--p-whisper);
    padding: 0.5rem;
    border-radius: 15px;
  }

  .player-name{
    font-weight: bolder;
    padding: 0.3rem;
    background-color: var(--p-graphite);
    width: 9.8rem;
    justify-self: center;
    color: var(--p-whisper);
    border-radius: 8px;
    overflow-x: hidden;
    text-overflow: ellipsis;
  }

  .item-middle{
    width: 50%;
    display: flex;
    justify-content: space-around;
    background-color: var(--p-graphite);
    min-height: 8rem;
    height: fit-content;
    align-self: center;
    padding: 0.5rem 0;
    font-size: 1.3rem;
    color: var(--p-whisper);
    border-radius: 8px;
  }

  .character-image-section{
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    width:fit-content;
    justify-self: center;
    border-radius: 8px;
    padding-top: 0.5rem;
  }

  .table-list{
    display: flex;
    flex-direction: column;
    background-color: var(--p-madison-700);
    gap: 0.3rem;
  }

  .character-image{
    width: 120px;
    height: 120px;
    background-color: var(--p-graphite);
    padding: 0.2rem;
    border-radius: 8px;
  }
  .character-fill-image{
    width: 20px;
    
  }
  .character-filler{
    background-color: var(--p-surface-700);
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    padding: 0 0.2rem;
    padding-top: 0.5rem;
  }
  
  .table-paginator{
    width: 70%;
    justify-self: center;
  }

  .dialog-buttons{
    display: flex;
    width: 100%;
    justify-content: end;
    gap: 1rem;
  }

  .detail-dialog{
    max-width: 65rem;
    width: 65rem;
    padding: 0 !important;
    padding-bottom: 0.5rem !important;
  }

  .p-dialog-content{
    padding: 0 0.5rem;
  }

  .p-dialog-header{
    padding: 0.5rem;
  }
  
  .p-dialog-title{
    font-size: 1.5rem;
  }

  .dialog-content{
    background-color: #1d1d1d;
    border-radius: 8px;
    padding: 0.5rem;
  }

  .player-display{
    background-color: var(--p-madison-300);
    width: 50%;
    display: flex;
    justify-content: center;
    padding: 0.5rem;
    justify-self: center;
    margin-bottom: 0.5rem;
    border-radius: 8px;
    gap: 0.5rem;
    text-align: center;
    
  }

  .display-left, .display-right,.display-bracket-details{
    width: 33%;
  }

  .display-name{
    padding: 0;
    margin: 0;
    text-align: center;
    background-color: var(--p-madison-700);
    color: var(--p-whisper);
    border-radius: 8px;
    padding: 0 0.2rem;
  }
  .display-bracket-details{
    text-align: center;
    font-weight: bolder;
    font-size: 1.5rem;
    padding: 0 0.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: fit-content;
    align-self: center;
    border-radius: 8px;
    background-color: var(--p-madison-700);
    color: var(--p-whisper);
  }

  .display-bracket{
    text-decoration: underline;
  }

  .display-character{
    width: 100px;
    max-width: 100%;
  }

  .winner-char{
    animation: winner-glow 3s linear infinite;
  }

  .loser-char{
    animation: loser-glow 3s linear infinite;
  }

  .set-search{
    width: 50%;
    margin: 1.5rem 0;
    background-color: var(--p-madison-700);
    border-color: #efefef;
  }

  .display-timeline{
    justify-self: center;
    display: flex;
    gap: 1.5rem;
    max-width: 95% !important;
    width: fit-content;
    justify-content: center;
  }

  .timeline-item{
    background-color: var(--p-madison-700);
    color: var(--p-whisper);
    padding: 0.3rem;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    flex-direction: column;
    filter: drop-shadow(0px 0px 3px var(--p-madison-300));
  }

  .timeline-content{
    width: 100%;
    text-align: center;
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    background-color: #1d1d1d;
    border-bottom-right-radius: 6px;
    border-bottom-left-radius: 6px;
  }

  .timeline-opposite{
    text-align: center;
    font-weight: bolder;
  }

  .timeline-match{
    height: fit-content;
  }

  .timeline-img{
    max-width: 100%;
    width: 15rem;
    height: auto;
    display: block;
  }

  .timeline-opposite-text{
    width: 100%;
    text-align: center;
  }

  .display-video{
    padding: 0.5rem;
    justify-self: center;
    width: fit-content;
    text-align: center;
    margin: 1rem;
    border-bottom-left-radius: 15px;
    border-bottom-right-radius: 15px;
    background-color: var(--p-whisper);
  }

  .match-winner{
    filter: drop-shadow(0px 0px 5px lime);
  }
  .match-loser{
    filter: grayscale(100%);
  }

  @keyframes winner-glow {
    0%{
      filter: drop-shadow(0px 0px 10px lime);
    }
    50%{
      filter: drop-shadow(0px 0px 1px darkgreen);
    }
    100%{
      filter: drop-shadow(0px 0px 10px lime);
    }
  }

  @keyframes loser-glow {
    0%{
      filter: drop-shadow(0px 0px 10px red);
    }
    50%{
      filter: drop-shadow(0px 0px 1px darkred);
    }
    100%{
      filter: drop-shadow(0px 0px 10px red);
    }
  }

  @keyframes help-glow {
    0%{
      filter: drop-shadow(0px 0px 8px var(--pampas));
    }
    50%{
      filter: drop-shadow(0px 0px 4px var(--astral));
    }
    100%{
      filter: drop-shadow(0px 0px 8px var(--pampas));
    }
  }



</style>