/* React-managed data which, when changed, causes the component to re-render & the Ul to update. 
Make components configurable (and therefore reusable) by passing input data to them.
Return (potentially dynamic) HTML(ish)code to define the actual markup that will be rendered.
the core Ui building block - compose the user interface by combinig multiple components
*/
import img1 from './img/components.png'
import img2 from './img/jsx-ui.png'
import img3 from './img/config.png'
import img4 from './img/state-mgmt.png'

export const CORE_CONCEPTS= [
    {
        id: 0,
        image: img1,
        title: 'Components',
        info: 'the core Ui building block - compose the user interface by combinig multiple components',
        code:`function (){
            return <h1>Hello, World!</h1>}`
    },
    {   
        id: 1,
        image: img2,
        title: 'JSX',
        info:'Return (potentially dynamic) HTML(ish)code to define the actual markup that will be rendered.',
        code:` <h1>Hello, World!</h1>
                <p>Time to learn React!</p>`
    },
    {
        id: 2,
        image: img3,
        title: 'Props',
        info:'Make components configurable (and therefore reusable) by passing input data to them. ',
        code:` <h1>Hello, World!</h1>
                <p>Time to learn React!</p>`
    },
    {
        id: 3,
        image: img4,
        title: 'State',
        info:'React-managed data which, when changed, causes the component to re-render & the Ul to update. ',
        code:`function (){
            return <h1>Hello, World!</h1>}`
    }

]