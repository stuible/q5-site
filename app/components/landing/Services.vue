<template>
  <ul id="services">
    <li>
      Web
      <br>Development
    </li>
    <li>
      Design
      <br>Strategy
    </li>
    <li>
      <span>
        Enterprise
        <br>Solutions
      </span>
    </li>
  </ul>
</template>

<style lang="scss">
#services {
  display: flex;
  letter-spacing: -0.045em;
  line-height: 1.12;
  font-weight: bold;
  justify-content: space-between;

  // On phones the words sit inside the Q5 mark and shrink with it
  font-size: shrink-below($logo-text-shrink-below, $mobile-font-size * 0.75);
  @include breakpoint(phone) {
    font-size: clamp(1rem, 4.7vw - 4.6px, 2.5rem);
  }

  li {
    &:last-child,
    &:first-child {
      width: 50%;
    }

    &:last-child {
      justify-content: flex-end;
      display: flex;
    }
  }
}
</style>