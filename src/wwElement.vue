<template>
  <div
    class="flip-card-wrapper"
    :style="wrapperStyle"
    @click="handleClick"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div
      class="flip-card-inner"
      :class="{ 'is-flipped': isFlipped }"
      :style="innerStyle"
    >
      <!-- Front Side -->
      <div class="flip-card-side flip-card-front" :style="frontStyle">
        <div class="card-header">
          <h2 class="card-title">
            {{ content?.frontTitle || 'Title' }}
          </h2>
          <p class="card-description">
            {{ content?.frontDescription || 'This is my description text.' }}
          </p>
        </div>
        <div
          class="card-image"
          :style="frontImageStyle"
        />
      </div>

      <!-- Back Side -->
      <div class="flip-card-side flip-card-back" :style="backStyle">
        <div class="card-header">
          <h2 class="card-title">
            {{ content?.backTitle || 'Back Title' }}
          </h2>
          <p class="card-description">
            {{ content?.backDescription || 'This is the back side description.' }}
          </p>
        </div>
        <div
          class="card-image"
          :style="backImageStyle"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue';

export default {
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  emits: ['trigger-event'],
  setup(props, { emit }) {
    /* wwEditor:start */
    const isEditing = computed(() => {
      return props.wwEditorState?.isEditing || false;
    });
    /* wwEditor:end */

    // Internal variable for flip state
    const { value: isFlipped, setValue: setIsFlipped } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: 'isFlipped',
      type: 'boolean',
      defaultValue: false,
    });

    // Wrapper styles (card dimensions)
    const wrapperStyle = computed(() => ({
      '--card-width': props.content?.cardWidth || '300px',
      '--card-height': props.content?.cardHeight || '400px',
      '--animation-speed': `${props.content?.animationSpeed || 0.6}s`,
    }));

    // Inner container styles
    const innerStyle = computed(() => ({
      '--border-radius': props.content?.borderRadius || '12px',
    }));

    // Front side styles
    const frontStyle = computed(() => ({
      backgroundColor: props.content?.frontBackgroundColor || '#2d2d2d',
      color: props.content?.frontTextColor || '#ffffff',
      borderRadius: props.content?.borderRadius || '12px',
      boxShadow: props.content?.showShadow ? '0 8px 24px rgba(0, 0, 0, 0.15)' : 'none',
    }));

    // Back side styles
    const backStyle = computed(() => ({
      backgroundColor: props.content?.backBackgroundColor || '#2d2d2d',
      color: props.content?.backTextColor || '#ffffff',
      borderRadius: props.content?.borderRadius || '12px',
      boxShadow: props.content?.showShadow ? '0 8px 24px rgba(0, 0, 0, 0.15)' : 'none',
    }));

    // Front image styles
    const frontImageStyle = computed(() => ({
      backgroundImage: props.content?.frontImage ? `url(${props.content.frontImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }));

    // Back image styles
    const backImageStyle = computed(() => ({
      backgroundImage: props.content?.backImage ? `url(${props.content.backImage})` : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    }));

    // Click handler
    const handleClick = () => {
      if (props.content?.flipMode === 'click') {
        const newFlipState = !isFlipped.value;
        setIsFlipped(newFlipState);

        emit('trigger-event', {
          name: 'card-flip',
          event: { isFlipped: newFlipState }
        });
      }
    };

    // Hover handlers
    const handleMouseEnter = () => {
      if (props.content?.flipMode === 'hover') {
        setIsFlipped(true);

        emit('trigger-event', {
          name: 'card-flip',
          event: { isFlipped: true }
        });
      }
    };

    const handleMouseLeave = () => {
      if (props.content?.flipMode === 'hover') {
        setIsFlipped(false);

        emit('trigger-event', {
          name: 'card-flip',
          event: { isFlipped: false }
        });
      }
    };

    // Watch for initial flip state changes
    watch(() => props.content?.initialFlipState, (newValue) => {
      if (newValue !== undefined) {
        setIsFlipped(newValue);
      }
    }, { immediate: true });

    return {
      isFlipped,
      wrapperStyle,
      innerStyle,
      frontStyle,
      backStyle,
      frontImageStyle,
      backImageStyle,
      handleClick,
      handleMouseEnter,
      handleMouseLeave,
      /* wwEditor:start */
      isEditing,
      /* wwEditor:end */
    };
  },
};
</script>

<style lang="scss" scoped>
.flip-card-wrapper {
  width: var(--card-width);
  height: var(--card-height);
  min-width: 200px;
  min-height: 300px;
  perspective: 1000px;
  cursor: pointer;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform var(--animation-speed) ease-in-out;
  transform-style: preserve-3d;

  &.is-flipped {
    transform: rotateY(180deg);
  }
}

.flip-card-side {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  padding: 24px;
  box-sizing: border-box;
}

.flip-card-front {
  transform: rotateY(0deg);
}

.flip-card-back {
  transform: rotateY(180deg);
}

.card-header {
  flex-shrink: 0;
  margin-bottom: 20px;
}

.card-title {
  margin: 0 0 12px 0;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
  color: inherit;
}

.card-description {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  opacity: 0.7;
  color: inherit;
}

.card-image {
  flex: 1;
  width: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 12px;
  min-height: 200px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .flip-card-side {
    padding: 20px;
  }

  .card-title {
    font-size: 28px;
  }

  .card-description {
    font-size: 14px;
  }

  .card-header {
    margin-bottom: 16px;
  }
}

@media (max-width: 480px) {
  .flip-card-side {
    padding: 16px;
  }

  .card-title {
    font-size: 24px;
  }

  .card-description {
    font-size: 13px;
  }
}
</style>
