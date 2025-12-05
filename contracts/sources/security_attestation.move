module moveguard_ai::security_attestation {
    use std::signer;
    use std::vector;

    struct Attestation has copy, drop, store {
        id: u64,
        scan_id: vector<u8>,
        contract_name: vector<u8>,
        security_score: u8,
        risk_level: vector<u8>,
        timestamp: u64,
    }

    struct AttestationStore has key {
        owner: address,
        next_id: u64,
        attestations: vector<Attestation>,
    }

    public entry fun init_store(account: &signer) {
        let addr = signer::address_of(account);
        if (!exists<AttestationStore>(addr)) {
            move_to(account, AttestationStore {
                owner: addr,
                next_id: 0,
                attestations: vector::empty<Attestation>(),
            });
        }
    }

    public entry fun mint_attestation(
        account: &signer,
        scan_id: vector<u8>,
        contract_name: vector<u8>,
        security_score: u8,
        risk_level: vector<u8>,
        timestamp: u64,
    ) {
        let addr = signer::address_of(account);
        if (!exists<AttestationStore>(addr)) {
            move_to(account, AttestationStore {
                owner: addr,
                next_id: 0,
                attestations: vector::empty<Attestation>(),
            });
        };

        let store = borrow_global_mut<AttestationStore>(addr);
        let id = store.next_id;
        store.next_id = id + 1;

        let attestation = Attestation {
            id,
            scan_id,
            contract_name,
            security_score,
            risk_level,
            timestamp,
        };

        vector::push_back(&mut store.attestations, attestation);
    }

    public fun get_attestations(owner: address): &vector<Attestation> {
        let store = borrow_global<AttestationStore>(owner);
        &store.attestations
    }
}
