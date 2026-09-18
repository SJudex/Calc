const App = {
    data() {
        return {
            result: ""
        }
    },
    methods: {
        handleInput(e){
            if(e.target.localName !== 'button') return
            let value = e.target.textContent

            this.result = this.result.toString();

            if(value === 'C') {
                this.result = ""
            } else if(value === 'DEL') {
                this.result = this.result !== "Ошибка" ? this.result.slice(0, -1) : ""
            } else if(value === '=') {
                if (!this.result || ['+', '-', '·', ':'].includes(this.result.slice(-1))) return;
                try {
                    let expressionToCompute = this.result
                        .replace(/·/g, '*')
                        .replace(/:/g, '/')
                let computed = eval(expressionToCompute)

                if (computed === Infinity || isNaN(computed)) {
                    this.result = "Ошибка"
                } else {
                    this.result = computed.toString()
                }
                } catch (error) {
                    this.result = "Ошибка"
                }
            } else {
                if (this.result === "Ошибка") this.result = ""

                let charToAdd = value;
                if (value === 'X') charToAdd = '·';
                if (value === '÷') charToAdd = ':';

                let lastChar = this.result.slice(-1);
                let operators = ['+', '-', '·', ':'];
                
                if (operators.includes(lastChar) && operators.includes(charToAdd)) {
                this.result = this.result.slice(0, -1) + charToAdd;
            } else {
                this.result += charToAdd
            }
        }
        }
    }
}
Vue.createApp(App).mount('#app')