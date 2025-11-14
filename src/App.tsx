import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Slider from './components/Slider'
import Toggle from './components/Toggle'
import MenuButton from './components/MenuButton'
import MenuItem from './components/MenuItem'
import { MenuItemType } from './components/Menu'

function App() {
  const [sliderValue, setSliderValue] = useState(50)
  const [playerSliderValue, setPlayerSliderValue] = useState(30)
  const [toggleValue, setToggleValue] = useState(false)
  const [selectedMenuItem, setSelectedMenuItem] = useState('item1')

  // Sample menu items
  const menuItems: MenuItemType[] = [
    {
      id: 'item1',
      label: 'Menu item 1',
      onClick: () => setSelectedMenuItem('item1'),
      showCopyIcon: true,
      showCheckIcon: selectedMenuItem === 'item1',
      onCopy: () => navigator.clipboard.writeText('Menu item 1'),
    },
    {
      id: 'item2',
      label: 'Menu item 2',
      onClick: () => setSelectedMenuItem('item2'),
      showCopyIcon: true,
      showCheckIcon: selectedMenuItem === 'item2',
      onCopy: () => navigator.clipboard.writeText('Menu item 2'),
    },
    {
      id: 'item3',
      label: 'Menu item 3',
      onClick: () => setSelectedMenuItem('item3'),
      showCopyIcon: true,
      showCheckIcon: selectedMenuItem === 'item3',
      onCopy: () => navigator.clipboard.writeText('Menu item 3'),
    },
    {
      id: 'item4',
      label: 'Disabled item',
      disabled: true,
      showCopyIcon: true,
    },
  ]

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Design System Demo</h1>
      
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button label="Default" />
          <Button primary label="Primary" />
          <Button secondary label="Secondary" />
          <Button disabled label="Disabled" />
          <Button primary disabled label="Primary Disabled" />
          <Button secondary disabled label="Secondary Disabled" />
        </div>
      </section>
      
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Button Sizes</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button size="small" label="Small" />
          <Button size="medium" label="Medium" />
          <Button size="large" label="Large" />
          <Button primary size="small" label="Small Primary" />
          <Button primary size="medium" label="Medium Primary" />
          <Button primary size="large" label="Large Primary" />
        </div>
      </section>
      
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Slider Component</h2>
        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="font-medium">Default Slider</h3>
            <div className="w-64">
              <Slider value={sliderValue} onChange={setSliderValue} />
            </div>
            <p className="text-sm text-gray-500">Value: {sliderValue}</p>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">Default Slider with Focus</h3>
            <div className="w-64">
              <Slider value={sliderValue} onChange={setSliderValue} hasFocus />
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">Disabled Slider</h3>
            <div className="w-64">
              <Slider value={50} disabled />
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">Player Slider</h3>
            <div className="w-64">
              <Slider 
                type="player" 
                value={playerSliderValue} 
                onChange={setPlayerSliderValue} 
              />
            </div>
            <p className="text-sm text-gray-500">Value: {playerSliderValue}</p>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">Player Slider with Focus</h3>
            <div className="w-64">
              <Slider 
                type="player" 
                value={playerSliderValue} 
                onChange={setPlayerSliderValue} 
                hasFocus 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">Disabled Player Slider</h3>
            <div className="w-64">
              <Slider type="player" value={50} disabled />
            </div>
            <p className="text-sm text-gray-500">*Note: Progress and knob are hidden in disabled player state</p>
          </div>
        </div>
      </section>
      
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Toggle Component</h2>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="font-medium">Toggle States (Off)</h3>
            <div className="flex flex-wrap gap-8 items-center">
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={false} onChange={setToggleValue} />
                <span className="text-sm text-gray-500">Default</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={false} hasFocus />
                <span className="text-sm text-gray-500">Focus</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={false} disabled />
                <span className="text-sm text-gray-500">Disabled</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-medium">Toggle States (On)</h3>
            <div className="flex flex-wrap gap-8 items-center">
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={true} onChange={setToggleValue} />
                <span className="text-sm text-gray-500">Default</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={true} hasFocus />
                <span className="text-sm text-gray-500">Focus</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={true} disabled />
                <span className="text-sm text-gray-500">Disabled</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-medium">Interactive Toggle</h3>
            <div className="flex items-center gap-4">
              <Toggle 
                checked={toggleValue} 
                onChange={setToggleValue} 
              />
              <span>Toggle is {toggleValue ? 'ON' : 'OFF'}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Menu Component</h2>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="font-medium">Menu Button</h3>
            <div className="flex flex-wrap gap-8 items-center">
              <MenuButton 
                label="Menu" 
                items={menuItems} 
              />
              
              <MenuButton 
                label="Disabled Menu" 
                items={menuItems} 
                disabled
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-medium">Menu Items</h3>
            <div className="bg-gray-800 p-4 rounded-md w-64">
              <div className="space-y-1">
                <MenuItem 
                  label="Enabled Item" 
                  showCopyIcon 
                  showCheckIcon
                />
                
                <MenuItem 
                  label="Hovered Item" 
                  showCopyIcon 
                  selected
                />
                
                <MenuItem 
                  label="Disabled Item" 
                  showCopyIcon 
                  disabled
                />
              </div>
            </div>
            <p className="text-sm text-gray-500">Selected item: {selectedMenuItem}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
