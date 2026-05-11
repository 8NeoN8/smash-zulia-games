<template>
  <Menubar :model="items" class="my-menubar">
    <template #item="{ item, props, hasSubmenu }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a :href="href" v-bind="props.action" @click="navigate">
                <span :class="item.icon" />
                <span>{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else :href="item.url" :target="item.target" v-bind="props.action">
            <span :class="item.icon" />
            <span>{{ item.label }}</span>
            <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
        </a>
    </template>
  </Menubar>
  
  <RouterView></RouterView>
</template>

<script>
  export default {
    data() {
      return {
        items: [
          {
            label: 'Home',
            icon: 'pi pi-home'
          },
          {
            label: 'Stats',
            icon: 'pi pi-chart-bar',
            router: '/stats'
          },
          {
            label: 'Socials',
            icon: 'pi pi-search',
            items: [
              {
                label: 'Youtube',
                icon: 'pi pi-youtube',
                url: 'https://www.youtube.com',
                target:'_blank'
              },
              {
                label: 'Twitter',
                icon: 'pi pi-twitter',
                url: 'https://www.twitter.com',
                target:'_blank'
              },
              {
                label: 'Github',
                icon: 'pi pi-github',
                url: 'https://www.github.com',
                target:'_blank'
              },
            ]
          },
          {
            label: 'FAQ',
            icon: 'pi pi-question-circle'
          },
          {
            label: 'Contact',
            icon: 'pi pi-envelope'
          }
        ]
      }
    }
  }


/* 
.my-menubar{
 height: 2.3rem;
}

.my-menubar > ul{
  width: 100%;
  display: flex;
  justify-content: space-around;
}
*/
</script>

<style>


.my-menubar{
  height: 2.5rem;
}

.my-menubar > ul{
  width: 100%;
  display: flex;
  justify-content: space-around;
}
.p-menubar-item-link{

  padding: 0.4rem !important;
}

#app{
  margin: 0rem;
  padding: 0rem;
}

body{
  padding: 0;
  margin: 0;
}
</style>
