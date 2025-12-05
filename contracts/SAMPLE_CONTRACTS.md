# MoveGuard AI – Sample Move Contracts for Testing

These contracts are designed to test the current demo issues that the MoveGuard AI UI and backend are showing:

- Missing access control on `withdraw`
- Integer overflow risk on `total = total + amount`
- Resource not properly stored after `move_from`

You can:
- Copy/paste any code block below into the **Scan** page textarea, or
- Save a block as a `.move` file (for example `TokenSwap.move`) and upload it.

---

## 1. TokenSwap (with missing access control)

```move
module 0x123::token_swap {
    use std::signer;

    struct Balance has key {
        value: u64,
    }

    const E_NOT_AUTHORIZED: u64 = 1;

    public fun init(account: &signer, initial: u64) {
        let addr = signer::address_of(account);
        move_to(&addr, Balance { value: initial });
    }

    // VULNERABLE: missing access control. Anyone can call this.
    public fun withdraw(amount: u64) {
        let addr = @0x123;
        let balance = borrow_global_mut<Balance>(addr);
        balance.value = balance.value - amount;
    }
}
```

This should trigger the **Missing Access Control** issue in the demo.

---

## 2. OverflowToken (integer overflow risk)

```move
module 0x123::overflow_token {
    use std::signer;

    struct Supply has key {
        total: u64,
    }

    const E_OVERFLOW: u64 = 2;

    public fun init(account: &signer) {
        let addr = signer::address_of(account);
        move_to(&addr, Supply { total: 0 });
    }

    // VULNERABLE: addition without overflow check.
    public fun mint(account: &signer, amount: u64) {
        let addr = signer::address_of(account);
        let supply = borrow_global_mut<Supply>(addr);
        supply.total = supply.total + amount;
    }
}
```

This should match the **Integer Overflow Risk** pattern (`total = total + amount;`).

---

## 3. ResourceVault (resource not properly stored)

```move
module 0x123::resource_vault {
    use std::signer;

    struct Vault has key {
        value: u64,
    }

    public fun init(account: &signer, value: u64) {
        let addr = signer::address_of(account);
        move_to(&addr, Vault { value });
    }

    // VULNERABLE: resource moved out but not stored again.
    public fun take_raw(account: &signer) {
        let addr = signer::address_of(account);
        let vault = move_from<Vault>(addr);
        // Missing storage or destruction of `vault` here
    }
}
```

This should match the **Resource Not Properly Stored** issue in the demo.

---

## 4. CombinedDemo (all issues in one module)

```move
module 0x123::combined_demo {
    use std::signer;

    struct Balance has key {
        value: u64,
    }

    const E_NOT_AUTHORIZED: u64 = 1;
    const E_OVERFLOW: u64 = 2;

    public fun init(account: &signer, initial: u64) {
        let addr = signer::address_of(account);
        move_to(&addr, Balance { value: initial });
    }

    // VULNERABLE: missing access control
    public fun withdraw(amount: u64) {
        let addr = @0x123;
        let balance = borrow_global_mut<Balance>(addr);
        balance.value = balance.value - amount;
    }

    // VULNERABLE: possible overflow
    public fun add_liquidity(account: &signer, amount: u64) {
        let addr = signer::address_of(account);
        let balance = borrow_global_mut<Balance>(addr);
        balance.value = balance.value + amount;
    }

    struct Vault has key { value: u64 }

    public fun init_vault(account: &signer, value: u64) {
        let addr = signer::address_of(account);
        move_to(&addr, Vault { value });
    }

    // VULNERABLE: resource not stored
    public fun take_vault_raw(account: &signer) {
        let addr = signer::address_of(account);
        let vault = move_from<Vault>(addr);
        // Missing storage of `vault`
    }
}
```

Use this module if you want to see multiple issues reported from a single scan.
