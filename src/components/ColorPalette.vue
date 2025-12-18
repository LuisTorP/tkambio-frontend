<script setup lang="ts"></script>

<template>
  <div class="color-palette">
    <h2>Paleta de Colores</h2>
    
    <div class="colors-grid">
      <div class="color-card">
        <div class="color-swatch primary"></div>
        <div class="color-info">
          <h3>Primary</h3>
          <p>#4563E6</p>
        </div>
      </div>
      
      <div class="color-card">
        <div class="color-swatch secondary"></div>
        <div class="color-info">
          <h3>Secondary</h3>
          <p>#FFBE12</p>
        </div>
      </div>
    </div>
    
    <div class="buttons-demo">
      <h3>Ejemplo de Botones</h3>
      <div class="buttons-group">
        <button class="btn-primary">Botón Primary</button>
        <button class="btn-secondary">Botón Secondary</button>
        <button class="btn-outline">Botón Outline</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '@/assets/styles/variables';
@import '@/assets/styles/mixins';

.color-palette {
  padding: $spacing-xl;
  
  h2 {
    margin-bottom: $spacing-xl;
  }
}

.colors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: $spacing-lg;
  margin-bottom: $spacing-2xl;
}

.color-card {
  border: $border-width-thin solid $gray-200;
  border-radius: $border-radius-lg;
  overflow: hidden;
  box-shadow: $shadow-md;
}

.color-swatch {
  height: 120px;
  width: 100%;
  
  &.primary {
    background-color: $primary-color;
  }
  
  &.secondary {
    background-color: $secondary-color;
  }
}

.color-info {
  padding: $spacing-md;
  background-color: $white;
  
  h3 {
    margin-bottom: $spacing-xs;
    font-size: $font-size-lg;
  }
  
  p {
    margin: 0;
    font-family: monospace;
    color: $gray-600;
  }
}

.buttons-demo {
  margin-top: $spacing-2xl;
  
  h3 {
    margin-bottom: $spacing-lg;
  }
}

.buttons-group {
  display: flex;
  gap: $spacing-md;
  flex-wrap: wrap;
}

.btn-primary {
  @include button-primary;
}

.btn-secondary {
  @include button-secondary;
}

.btn-outline {
  @include button-outline;
}
</style>

