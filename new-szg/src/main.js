import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

/* import tailwind from "tailwindcss";
import primeui from 'tailwindcss-primeui' */

import { createI18n } from 'vue-i18n'

import { router } from './router/router'

import PrimeVue from 'primevue/config';

import 'primeicons/primeicons.css'

import { definePreset } from '@primeuix/themes';

import Aura from '@primeuix/themes/aura';

import Button from "primevue/button"
import Menubar from 'primevue/menubar';
import { semantic } from '@primeuix/themes/aura/base'
import Checkbox from 'primevue/checkbox';
import CheckboxGroup from 'primevue/checkboxgroup';
import AutoComplete from 'primevue/autocomplete';
import InputText from 'primevue/inputtext';
import DatePicker from 'primevue/datepicker';
import FloatLabel from 'primevue/floatlabel'
import Tooltip from 'primevue/tooltip';
import DataView from 'primevue/dataview';
import Paginator from 'primevue/paginator';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import ColumnGroup from 'primevue/columngroup';   // optional
import Row from 'primevue/row';                   // optional
import Tag from 'primevue/tag';
import Skeleton from 'primevue/skeleton';
import Dialog from 'primevue/dialog';
import Toast from 'primevue/toast';
import ToastService from 'primevue/toastservice';
import Select from 'primevue/select';
import Timeline from 'primevue/timeline';
import IftaLabel from 'primevue/iftalabel';



const app = createApp(App);

const MyPreset = definePreset(Aura, {
	//Your customizations, see the following sections for examples
	/* semantic: {
		primary: {
			50: '{calico.300}',
		}
	},
	components: {
		menubar: {
			colorScheme: {
				light: {
					root: {
						background: '{calico.300}',
						color: '{madison.700}'
					},
					border: {
						color: '{calico.300}'
					},
					item:{
						icon:{
							color: '{madison.700}',
							focus:{
								color: '{blue.600}'
							}
						},
						focus:{
							background: '{calico.500}',
							color: '{blue.600}'
						},
						active:{
							background: '{calico.700}',
							color: '{madison.200}'
						}
					}
				},
				dark:{
					root: {
						background: '{madison.700}',
					},
					border: {
						color: '{madison.700}'
					},
				}
			}
		}
	}, */
});

app.use(PrimeVue, {
    theme: {
        preset: MyPreset,
        
        options: {
					darkModeSelector: '.my-app-dark',
					cssLayer: true
        }
    }
});

const i18n = createI18n({
  // something vue-i18n options here ...
})

app.component('Button', Button);
app.component('Menubar', Menubar)
app.component('Checkbox', Checkbox);
app.component('CheckboxGroup', CheckboxGroup)
app.component('AutoComplete', AutoComplete);
app.component('InputText', InputText);
app.component('DatePicker', DatePicker);
app.component('FloatLabel', FloatLabel);
app.component('DataView', DataView);
app.component('Paginator', Paginator);
app.component('DataTable', DataTable);
app.component('Column', Column);
app.component('ColumnGroup', ColumnGroup);
app.component('Row', Row);
app.component('Tag', Tag);
app.component('Skeleton', Skeleton);
app.component('Dialog', Dialog);
app.component('Toast', Toast);
app.component('Select', Select);
app.component('Timeline', Timeline);
app.component('IftaLabel', IftaLabel);

app.directive('tooltip', Tooltip);

app.use(i18n)
app.use(router)
app.use(ToastService);

app.mount('#app')