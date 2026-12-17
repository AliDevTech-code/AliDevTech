// Projects Data - Add your new projects here!
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveLink: string;
  orderLink: string;
  price?: string;
  sold?: boolean;
}

export const projects: Project[] = [
  {
    id: 30,
    title: "Digital Udhar — Smart Khata Web App",
    description: "Mobile-friendly digital ledger for shopkeepers with private accounts, customer-wise udhar and wasooli, editable transactions, automatic balances, PDF receipts and WhatsApp sharing.",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL", "Web App", "WhatsApp"],
    image: "/images/digital-udhar-preview.webp",
    liveLink: "https://digital-udhar-taupe.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a digital khata web app like Digital Udhar. Please share the details.")
  },
  {
    id: 29,
    title: "Khan Electronics — Home Appliance Store",
    description: "A responsive storefront for a Karachi appliance shop, with the owner’s photo, a searchable product catalog, category filters and direct WhatsApp ordering.",
    tags: ["HTML5","CSS3","JavaScript","E-Commerce","WhatsApp Ordering"],
    image: "https://khan-electronics-bice.vercel.app/assets/owner-preview.jpg",
    liveLink: "https://khan-electronics-bice.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali%2C%20I%20am%20interested%20in%20an%20electronics%20website%20like%20Khan%20Electronics.%20Please%20share%20the%20details."
  },
  {
    id: 28,
    title: "New Star Furniture — Furniture Store Website",
    description: "Responsive furniture catalog for a Rawalpindi shop, with searchable chair, table and stool listings, category filters and WhatsApp price inquiries and orders.",
    tags: ["HTML5","CSS3","JavaScript","Furniture","WhatsApp Ordering"],
    image: "data:image/webp;base64,UklGRgYpAABXRUJQVlA4IPooAABQ6ACdASq4AbgBPmEulUakIqSmqHKJYNAMCWduxLVMoYajZM8mcjQ0kJhT2efNJ07Jjevm+Zp43/Ef5/uQfbv57NP/k34B/f/3zjv/bfEL/Jv7R6o0LH3tQV/Tf2D/oeYv9F/3/8N6ufXH/j+4B/OP5J/qfX7/I+RD8v/3X7cfAN/Ff69/7/8R/m/iI/uv269c/1r+zPtAEk5asvnwJlT4kUmGXiPlA/GRZueA+OuItdIjgMyBP2uH4HDk7TYfvzxWP5bjsfIQNAOz6mgCIq/rIACb+/ZgF//3ozOWec4jtSnx/4oixzX20wdY+sCED15OuglT6Lf9QMpCqYGpP4Ggx9VlMPDCJDNkBe1TeSfKJ6DTywADH7jYmfZtzolAduHXEKd54+EZLBPzP2ofXpJIaS3AEuqA2k5IqDb31HPuOb2RMN5dPn5+dewSkX3MahX6epQaNkiwKcSlaxWHhv0M7XT/MwYk4FNONZFKd97y9JYMACuDsz9cO2nH/0f4niVh55QnMsM3EfzG7K8LFETCjminBW8C1/iizpYzQSrqINPRCnGs1M5P/LhWTuRwpauu4hlorBeXgUVh4YE0Ogvux0MkNQZZ0hwb5B70MOuE+9Cqrsn+2Ta+dP3HVyaaaVZztzMtm6z/Sblb3PvLs9fIVARwZAf7rnW1zU8jrSjcHMh3CpWbfZpIly4nOi/PSUraRCXwDKFia9c3LF2wfCFgFPBkKFgz9/Ny1kQPlB+x647/8yNcVSZD6ZwifhLdWl5rdEKfe7vxbCknL2j5JDhgi/eDW6jkANutO0Fg+Ms/N+FmcmzPfhma/oOT4Be1mdmuG6vSydL6oNcwAJXKKmUL+RMUhuuv7dYwTmDoFe1uMD0eP5vZjP6b2RD2vJ9IUv6wkg+FqfmWblFLCXGS/zkZ7Y6yWOUUx2D7g2jKR/6ZGQdwgkwDXdZpyZ+sd38tELmVRQClyBS/dw/mWjmYzqRDs+HK7xMk9LgmYmuLqeLtqwp2d1PR+yvgLgXgC0IFYtTu3DGAk97kQ8MgZwXbPmmkasd0JTOBUHCDVpP6Dy/v5ukF9ZQ18Ex9uIeshzEcqR+jYu92dihfvixBbXqEfdVVTlPZOdnozkZ0UeKlWiRrL4t6vLuWjGj0aqNtsqgjoNdMqIp/DfrSac+8UFMIz4UAXHqLlOpVaaW0b3KRZZR6/0BFI71itYGNtuaxze8onnrIldMS8LLJUkP8jmTELtOiX0alColQ/EhI7bumHkkHwwAubEGPrvn9CiSHyyHgP2sA48aNfJsqMUYNF/9kD5K9vKOQE7XdlZXpNm906BiETplckIab/kqJ+Iicu11SzfdaRm9vB2lYWkClAYC/itQMG5EREwsxkteV7RkHbaRH4sC7zDnr1kiGbDNbEY4mqg38F554i84edl62egW1nkeCWu/PISaf3cTP/gAa1B5NdLpVy7mhLy9Yobt08OUIHIWaxHWxWf+eKx3PFlcToSlJo40ztJu2zUtwSqhaiLO4XpfMWikLSXAJBgfQaRwvVLTgQtEB4sou+nT8ApeBoCRFQCA2R3w0k8wLTeLCVn9cFEwsFfhMenNxoGXwDe5eg6o0CTD+Wub5p1eMaAggFrcbchyt/uTOmBxs2Re9O6UhftRWJ4PLodIzeBCJ+PTLTnY7HwNM/qsFp3Puo3kDLGEDbCZG8aP0BZKVIDdUcbjv+1em2OLZWQo49SqyRWyabKz99rKo1FBaOwwuFG55F++oK1ZQqYPuXipXbfifRvk/5T9S09nq6596+TM9CACpvVQGjwvYyc+FFGPy/49Lw+7cl9qeKaV8MTDNltpdKrov6+S3vEs/G9q0m/YGKNR0HIy2zsWL15LLMptX+cwCZeBpfg+wQnuxbAEy00LcfucjsEEFCA0VpyumTNgvz97zeU/OJ9YQhga2Do4IvAUgEOdT4vkJgrz5mnhaxee86G2IH+Iw6RLKPakNVzwi6UPbGIJpSyrL0gOxr1yig6B1PtrWfFR0nxmCLPZfYUSxhn6ZzO8cupQC/Xp3VnJitGLgeXVh5VnobZD+81qfvfjXHiKtLHJhO+DlqSx/CxRh/giHiLaL6+g7sJ1OfJEYvps4bDR1ixIu5n/A7ye3mi1MDyU2F+ceC4DR0GqQ9nrV6lTsaXaT4iAV8yCvijiXjo9zu+7mhzmQGO8UMnICBeKcEa3mc2tQrViPIzBF/lzs31dG5DCdbjOoxtIP1rETZsHjmXxk/1M2UoDG1cKOUYdRUpXtDe55YKeoWJD441Z4AGnDxT/D6PRNVyaHLlxL/FfZLFL9bnFOjjfRuAwEa/1DTQ7tnKSBqxRhEG/4/yLM2FyaNd2Y1BaEAxRylWVu24W2y71bCIeyNEkCnAP5MRbTVnMzV9vPAix8IjXtq36+f5ITsw0MuUY7e3hTNUwf3LhUl+C81/ALL7GKlB26iSAimpZwOvQ03AVQrXoIVBKaMN/aqhI1y+4kh8JjZJYIAP7rjH/FNobIzvX+OsEICPQ2N95RnInFm6kNEPCl2eAT5ZvbCFCe1xNc6vnZh/kL0ImLqtJ6MT54VzT2soCR+iAanBPPWDrBkvlkV1NNO7v1x9Fsx5sWvMnqV2pd9qrgeqzv9JJSnu0vs6shT5KswjZh/0VjVmuwP6VpQIHSXwvekPaMmZfL7OqWY8j6DZJRUiyzeeGMuZ/dbHxUfiE1dW/J11GuxJ0uU/KmLxtgpCyujMqB50Leq2adCpSUK2M7BPHwNO6fbTnisLD9GnfpxeBIPMLSoNX8U3pCcTV6EH8BGNgdG1ZCyqY++tdaJfvBan+DFGdVKdMAZaT+8cQBGmrFQqM3/9Mc1mp+Ud3HNnSKXZIbq89w7FwnmhdTpXjyAzQtsxhOfzbJdOX/S6Wl96BotEy3bKK7dgu+zF9pLjyJfDPdMCVqFA0Ort10tXbaQ/2ZqcZHUC65UBq7Z3lvBGvHeS2F8FSpPQuGS5LwQKgdw3MlYzV7nMvISNy/myvK4Xr1zBLhZl6EHlFRYzFLUOLFEwOargXGKUVu7DKjBaZgRqSuxgLUwZtRGHQXsV8GN1wTE7W6lmux9mQZwOghwItztpHv4kAiOzD0pjzqaUwN2MnOvbZ394sOUkcmbEpzQOuYjJtR2Ni0zO4T1/OSRTvxobOTiMM4QvN348Zm3D7r8or4txIgvf5JRF0LywOKMXPhZXTqKNtFelBrdghdhsVUJ6ZpHxxOkkitnSiZ1N/itehU1VGS6kyh0elxMS8QL6Rv/35+fO6G+v7c/f4khJJ/SENKhfPRC8e6qz3UOJYtcAHsIf6X+Rv7EddIZV6YH+ePWYVR8MC3mqxjrj+YkPO604wQbYidi0TXTRZUdJXM3NsC387bp/nf3xyDUvtQ2jBrQbOF1BmITF2Pxn/2Nbnwo0oRlbUco0ulYqOjPf1/SY9uMuAyfNr+hmAmFxrCZZIVvQ6NeCUtJCRUgXGzYOk4uCpMpUdtOwigbMI7bRc5yRepnMX1BJTinTBZdfwK/2L9+/9FhoDUGIjwdGY03aeL4uzR2VbiKlz356ONk9JkfCw7FrAonw0tKKl1deBu11PoYgjlRR9frkzjY9b8v2uuesyDgbCXxNUBaCP0oCWS2aSoHLxgxnF1P+J6GXdKAC4EvAoWnMSIoV8hteQT3jbl0v9sfL/Z7y5TjjzGCyjivRUoaFb+bFe7js9uFo17rw/TPvo8ACJ6W+kcDbtnnTYfsMgJ6/tcb/AeH5E6aT+QmB2EAqWzeDWeBx0FOMSuLO10EHbEqDPWlPEj63u9kRgJ1tbOBpprbIQRuHrT1xWb5xd5ZYtGX+GL95n9BXelUFFPQC4/fRDw1u9tl4jC60MtHecRyNDl6vG3hJlb7ZzY5I4KsssBcKDO6K7HP7JIK0RtC6n3WnPBhP5ApgJwyjYp4gYFFEs2i/4xwXsSoik70vlo96r2OuL8+s0MlOBkNvznsLex22G1lO2jJPKq6MDVXBAjjKOJpS8PAnjJtrZuCU2ak8bDiWJwd2Cw3vbS42kkcm/tN32CGtmm6YC1GPfL5G6EjPaALNWUezDguuI5mFP5MNJi8Nl5eKgga7h8iuBw6MZQ/Zbfj7BQDLTDc8FRgLfNzECrw44gjr4NXwfwF8ENKOh7QXO/4idz2h5olFFjedDB944D70BIxhpwamFqTi9SERAKuAV/G2b2ZXwiQxG9tjrsAgxiiOP8WL+zMMJk4UK1aJmdIgs1wR4xoPcrzeexTqftsjcuZI7L6wTiDKaHADl5ZT9f9pB0/Vf96VdVf3kdgATlmFEqSRu9VJ31Ycjp3oKle5ck61mGj2PfwVHVDpnP0sWNOXD8bGJFt1xL019bDhndKJMpekqRymhsf1paeD8fGkmngT7HDChMDP3BB7aJEj4iG7U7bs2P0XScdJKYGGOW4WiVEc4PRFjeV0O3P1f332lYeps9/5fvEd5zfDJAgYMolY0AT9BSCwzO7PWDuDlzpo00sqkSLJb/Km7Bm+F36MPwuwt1bk7f17mphK+HEttYVMqEQ6hZ2dRab1hy8gC7FV9BbLotI+tj7c/os9t3mfXRJHvNhv2jnCn2q5OjOrMkBt4LIWzaPCegQBDfi93E5Rrtfs+E3Ke+VFcRjp30wJQcy/wWLeKObYbP0TDibh54QqUgOx5y+xYtwSD9MXz6DIGCsE2cNcJPe4fhwP19yzDVvXJ3AymJPOQHGOyB0OPIwdj2A3nf4a5LYVsBu/DPUKAK2F5hNdLnVe8vaUAGKL4f/CYc3JCV/mDVQjSKWLPpnJ7wd2UqdrOw1JVtXAFLJMkY0Jm7LFBw/J4Gtk82lAVCobBF1950+ve6E/1R1CylcmjcJmB+i5EtQFDZNWwMaB+UM/CLOvcZn7DPYFxefd47cHR648NearVsEB6wDJ9j6UEJB2BuWHdK9n+bEukO9YGIXqWeQHLNmafxh8sbsZ9Lv4eeOU0Pe8/645K22Fs0PftKz8aXPK5vzMki793q15v7sd7mrh3rTMlpnoxz+RIwmCjFzMLjFx4jkNOarsNDk1bHwTZC22TVs+vzW7hNkwl/Yq5b11j3VhcPA77jmWsHYKOYW0eyODbnJxdZvRXq8dRpPoYy2vk/jDfENwHlNOHG4sDiP8dFdoVddOSfFh7htulkl6XwO72IfO1BimCooU3O6211KlO/4vVxPRVTKl5P349HvXcXXfZkyyEvmFG2NHTVAeI3WZ+p5piOETOyemPBqkM5uoYBN+YsuQPH2DGdb2SY/CiBxBgbirSP3eq4mZRKXGIbZPFxtwbP9WVa20EwLFput+KQblGUOgRd6X9cjCRx8YjqztC4uRiSV8fQjpqbGoLRP+wNh8ba8MQmTcdwfY1DbvELFTPfKwRm0La3C9x5U2rMSyBI9ihfXiIAxlpt967MXHQ3WZeuy/qZHVOEXMWt1bp3xjM+vkDReGTxrxKTbr8pWorTd+VnBgGCctNNONwK8DF1oESgMEkjxUFMxRZibrshqgPhP85lqP6/xJoWEILZ6mZY0MvlBOnAZpKDwV3+oqP8qnKnR+k+Q3bC0Z2SGj+wMRIMTNKD7jytN94TllpIvj3aJv+l6086fmrgW5nX5RW7TSThhP7yxBEX/l0lkzBLFFaOy/pKRhYz+toGStUZpFDwIls4EmBvE4TOYRr3FjcfVc8mxQM1xq+cuK2BeGnqm8Z7yqLC3iMiLVcv+Ha7AmODvUay9lHxPdPn8kXsfnmVM+fNCpDjin7AvrkWTorYyRDzIFO1J3+//u7LRHNAD8h61zTqAop0IaoKZjCpw7mCEqklElMbrih4B6e9z2osBaR6+3qjjo/6bdGnbnLYPHUHLye6Rtbc7KB36AFwsl5ZNpaCcikyN0aj6KGY7X0awaje7D7Gz4+FsffSZ5Zi3Bvdw7kHAFPtSsl5xyX0rfOf+gndYoZAjvFO69hviRWWsDfsFZiFRceMOOxs0zX1L3XRasFeydLHDfXyz3VK31Z4jiKpPWR3FcWJVxv8x1uOeApa4MqY7P01vPvOgzWc9n+65LRLvqZnJf8u0WUX3SIiyK2BJxq72OLvfpBlFBSfzzuI0bx/ytVdCmSrxmtiv4MBxkuANK5GNyO44X++uqqb8NF9ZT8yvEfPBup0wnK6oMBFREbcvpDKQJRwtf8x87tZZzE8iCcGvK9jfPlM/+GPwutEQbottKYb8Ahn2xunUD3hqhqiFu18Cop7ik5sCXNr7s4dipho4+D6P2qrSOe3YAnt7XjMbb+ttRihOq9mAho0Gh0iw0oUJiGxhNNdDY6EfQsjH7JsJAeta6+afQaQpcklojcrbtbP90IFzQ2N6UR6we7pMqAjmxKjya5KTlq0rypgJ/eTN8NQOuzf1cf62kmr8MDHhs714kDPy6eQDifoDakKinMP5TORX2UPe0UEafOh/GsTlZITZEPCAWMh3KRHg5FB/tQCnHzbyoNy38Zmmgugxaz3tm/MtDa3RqZo295h6z9miyFQ8ht5mMs12EnfEhFj1wRXUfY4qKj9+G1mCga0Uc8rX3WJitkad1u9rKn4ntTnk5YMhX7Di1KZ8dVsNggAdTPrc3i8Ll5e6Vacxtgat1X9dxeqMLD/xoXgNKkX/DphWWtFCohEmc6Tm0PA8XYI7HUmcunblbSpt0i5RMtx+U3bkEkAfngNH55jaHVpEfKFziO1M6prKoKhy6QQlqwI7qt4qur2BnIYrbsRsy5ujAOtWp0bA+LhsZjsjbUIyzdSC6UOxKzKZZE8DP1WgvHet4VWTIPitPsKefTRzeectl8ag3kfCVMW/vq8SJVAifr5upDTYHEeKTQftl/Z6IbMiolcALQcrTBC1ZbnYmSQCiF0hO/teLNoR3uG+uUi5hicXSNzCG6K6wZNCcF6TMxSjz7JVxrL5Ox0CfSghrb7XP7AhtLq+CnkAE6qC7e7Q6heCYmuJeKDrC5PEgx4oGFSWSWaE207GYrKSe0KnGKPuoM1ygfIQ0n43F/Zsg6XmtHdtGMXs6d7goHGsDg67LZx+eBD9i1/asF3gLrYUnVBUlkV3KeTDN1bOWo408DhuCMEKKnbLpnasYijmpLNmIJfRwVqvv+Pzh6m3Th7bwRXySMX6qjvYsqikYj6GBMyGsyxbb4Ydult9GFJ7ghfDhWXns4aPB8PkAUSwVZ+DRFpu4sAPLB7SOM9yvoFJnczwtTaFFb/Ba8cRPG5Mwg6pfIuIW44IT2xLUH87yUILcjlefh9qEP09t7MZsel/dQXHX6cfbq352RdR2NdZG0e1NOJth5rZ6rJxSco25+JRUfCQiOwhtM2Tgn51OZGhellcrHIDDRo3wQEeXyxy34DhsgAN54dHyhUbyzdEpuLbtUi+D0D5T6jksnhsolcU8grVA/AnuqW6bDsrGiQgpIeiB9HP1nPB9zpMp7j8h8HPe7wsrKVID326mjDy7nLDg2VhQthenFAR8RZv+xI8EGBoqLeURZKAiZP++Bl5hFbQ0iXeRIoJzk0k0mIxQI8AmTkNRDUTNpQ4BNM9iNuRuVcFOUJt3wnyPZdaaMuN3R6n0I4fm/pgam2ikahIS08ih1+poJzDU8FcjXOsfi5k8g/XDktKYfMSWhG8J/n9lmrxD3KnCh7D/4bDyjwgcfnTtDvekAUyM2ybYFAQklm4na9/QBNIa/bjQ1ngpYuH9VSJ1OKv/pMOgzc+hqiZza/N5OOKaPSTG3kme+gFuosA+4vievg79MlJMUkGjaas4VHKL5O2UPj3ZSM0dlznyIKsLCb0yhY8BDAxs7fMXaYs3pR9HcvB1tb60YT+BmC4MapXhwdF0pVC2xZh1XkiIMIR4EQQyANAmrF9lHMx2Nl/9X1wGR83KkyxjnL3bib12nXKWsojnX25IME9PABJmWINfLUWquYrY0DB3fMUN9/MGTVyot3gmZJySkdFDQBYIvbrdbayFp7f7AZuEEoWFhTrdroA0Nc9rUrmw4AdM/GgYO80+9qDmMrJa4ST0ezVohnzjT8fg29qCtmRfCZ148uTc/ptKkJBl/ukD28vQEvC07xkwF0da1bsAOb+y+R/g2CYNSO9GsI4L0O+YWpHJXIkiNKQaODI/j4zlwL8x5f4tq9CsYTaJspvAZl/AMaQk29eRMCqijpUlfVaaUUDXJ1ZOhU2DXV7yoheiH3mD9deNjzYN5OMB9HsNk3m5Dr/BcpMGAgXgK6l744NmUUv82b7sndHDG4D7gxA3ifvnVPxjiM6J0b6xW5jqQ1pgUTBEb2vrgfTxWgcCQhloWotlomjmVUYO6a6N1T2zldT47GqZSRYXE8XotXvnQ3N6f6jyLLM5+jXZfs4kz4FxfJ+Pu4fpu5g041Y5kvLnDUVKoOJ2uU6KcT9bVCgdN0pYDuYoZlwMRW7FHbmpLFlP8qY/kvwnfImH33hDLlJEAzK+fNxOe0NvB8FnUmYGDua8o6nOXWAV9g2Db4azpDaU4AsY2VReUHiFuu8FYiCEmmKSQq8E9cxQAJMLdLCg8Y5nsmkmPvxyzLge+sZF3hmZCXoAjjdq79pQxLfYOG6CYnTO3hMDz1GhIPN7BcGELEuc2CVm+8eBZWyMRbFz+KGHkbbvHh6ig3wvLtyIyTyKfkA0YRpOZCm8aRCz3TuqCxWlUU3WWzhC0QVqwCrLdVx2/khFth6U/vUdTVmxuenrXnHZrThkzr41mI3vALQ9RV0yYqfpv/iun9olAkXL8NuzYuEYhF10Qd8+KAXMMTGdCVuI9TqZ2Wwij1+asvme+PHy25PAJcds5ZXnQVS/RzI2ccDCRBFbsSkQC8m7qvX7ck00VogB1jHaN3AlGscZwwDTqi/kxbCYFZgVpSmYPLsuV2Qy3JJTv+1Z+Hbw+EvKHYMFqRIaGsR/jywGY6zR2SvPH14y2KyWRQmglrmfOm4oSWKGLhy2rgxu/N3vSqIiyVUDa3EiOdBtDEHdjcHs+QtrgSJHAB4AxjCtiysfgaGqz1hx/KrgWqlG62stM8JfSAKA6MLcCVn3FJt7eDRBvnx6f3IvbNgjETBomnYgRV6qFkl9jqvdnrH4Qy99r8Qvus3crQPgAKaiAmvxIBTkIVMT8lAq62ZYtkd2QTHpfn9YVQ2g/RPuXNKd7uloRTfn5X+bM4qjPPD013eF51/q2iZUUX1ssybl+JdE6LnHs/JOKMNjOAnyCia0gSzcBy5MdgitTn5FpqBqP32tHk+S2VNtO6gnBPOoWm54PKpXEADDnslisRa7xH6ByuATkbM/4BR+aypkHqhHQyuWJHA09mAvl/34E10Hrq3YSsj6k3ChI2gYZo5r+CEs4navXqbvSzdMxdWhe63upIDVJom7/set3mqxAmg7g4bXkdpnNcJEwvThaogMA9K7x8/YXxTGmjm03mWBF8YWvY5AxaEtkqKpqAWJ3BYNs+AS82HcQnjkDoiQEpPSHE69FmsFUlPcmv7DivAN9lSzp54kDAt3yYCa7oGWko6Fj3BJOpne/DM4A6BZOKEbUWUcM38kDONfFlX3y+ntT04qCIzvhJtJQ4Ax+sUkHSTfuqc+0PykxapM/ZufFALvnu3w+77ZWyKxeSiY6lVuY4443SrW7DBbegy4KixLxUO8z7O38g4JoeOfGSbZfJR156CiVzF1SH5AzmrDFd4xfZuO+UFP3M9CfFp/vz6mphbWOZoH0UC34j2G1e3zs23eXTNxiWgf1Uc3LI0RdBQ2Ak+/aU4uW3sdXEYvnvKNNMdonKu+N0RyiF9m9vbrdNNXKRAQbAH4aRQFz7uYKDdWMEh7hRAYzXtBbgiE3oI1aM+6BRkhN7POYsWpqe8BOj+LflhL6iJm5EEVpTJquxzRjATsaUCVAgaalLEvCS5PoCDf5Sl4XJCDhXtcYHy3raO4uCrkGhx6sMEYYQ9zsdepRieP7WhrqTc8LcA1Fs7RBCTc4nlXyO3ghqT2gmDMfc+nnFdlTPOX3qpKyhg6sF6RcJkKl+GRGK2lRya+DRDTtcprz723xA8u2ijtPq91Lz+KJJujzvXCiErVHsJFZ3fHFdimoGIHaVy09J5kp63qeI4X3DmLOEmAFJHFeCiVoyNdweBU7wKn8NRS9lqyeELsRSnvwnHlL0D/US3OJiPSS8PfjoylcM5dkERc+KczQZCf1dvPvpYEHcAD/ATRbhYoZLNxgxlxancE1y/hOlAWC7LvAkcjPbNwU9zXznNrvHpGaa8vilW9NpoHqBzCN0vwuKFU8paxHWUff8hj3DanWxrG97dBT8I1qv9q+0l1Ewwvt6EgRDtAua340ZoSKEJc1lpZpuds+CZCAk7sp7TBlj5rcyc9ukadil56akbXTyX0xyKELkM+iANaCc+h8QVHlgq6NpkYHfXxy/phQED8AEHOfiQD2PC2XkgmemVLA7FANlv5QhQbVkT0qg9vZSrWNbVd6+szTdkd82EpNTBS6O5h04wVAeKCumGd/AaEObcfjaeyiUnTDHNxJfMRqEPetMylMLyUQUSqw6bRfnx0ShyAJe7y6NOeu1pLYBb37fGZrSqt7CtaGKrLSC1bRwsX9ZXyUR9Xt3VNNYJyOl6ONS3QgvX1vlNf4lKPYz751I6O1+dhIL01p10X4L7QEf9D+OYLcQ7w/5VSBf5z4BFPPt2g2OaQUnuHhvVFt2VvSwJeDNLx2mL+XxdI1LjVXjWXe1JEtLPtouOzreOH2jbI7rVwI3oCMI1ivQpMhQWZPfPe2nVCa/zuhoV70bwWndPH03a/nhEAN6+G3IcCEmePo6xv0NwmQS5Q2ur84IV0yIsfO1TCrTTTZSyvkc1dH3oMd//I8UuMmTNjGJXNyR5vyq78nCRz3pejDUrGKBs90I8ogFbt/SOzqUW2qg+TztIP58RiN/3bI9829Yv8ek0v30k0E87tPqsXuh+Lg5/g/pxksgNyitS0aQlQG//q+Gwv6L0/Fm4mVxOJx5Xbje4kf4FibexBR+ifSXSlQJBn/rgAvoDGuT0Fl1onTJzAw22gwUJIFON6hNJm5hC+JjNKBOMWBHzO3DokMWnMRcCAxaVxGqXeVoymoo6x262Sw/zmfb63Pv6hbKkksJR8JlFcCbwDRirrAY41nLz7Hhwj5wGSMan3DVjOe3OQzo/n/+trn6VKb10kecsaJvrQNi1FLihFjhwt94rnU/ulAZkv+qcIipVBuHby7V12TGuFBCmXy0mPdlQKUtFkDHKL5thK93xlQmipbrfdrfT9AiefyDM//73b7MU6O5FMO69x+gJiHO12IUXi9jEYAg44ef+I6vMq71Tb1E3t3tBdxlA4wCxQndZ6V39/7fc7K/cO9X2XrRnpTTzCte6DOhug/oDh4JfOwDhndoNVsku9p6IFjyp3eyfyka6kjTcic1x2eGP4zkt7Rpar/wAwuPDX6FdByRF5m+LuFB0XqzfRaI4AZq8asAkOK5g/kLD9F3rBcPfmZCtRQhZRPXV+bZlmwB6OpIyX3Cq9i2r4GEZw49dfTEzErDWstHX73s6fasLi1vmeuHqNnDuuY/eglLxdw+wG6LcNs8Krfx1Rl5IRUboMaDWO0llkGWc8RLghY6687NEGlAhQUlmzJ/H9h86gU67ssuS1jjHZNVhn/VGHYrs9SmAc8GMof4YwWUVAwdk5b6OVeBu+jZkj8cCE+JpojDfTjrMBiLEXh8pCghceeKPiJA1u3rb5Nl6v2lgcWcu2mKqLJKuf9Kn/nUFB3r2tICjApqPPUA6pIc3NQ5zGgoKCprIjLCC+b3zxpyM4PqFPBkTgBk1p8SFI0rAIRHOGZUdNN2PiVpUHsoixcg9yPQqijD6M/IZ2mRsxdudAxaoH+YgNjkc3bLwat7oharOCOnoHRhbvILghCiqIWyKuM0TqdKuCK7XJDQxWRpQTrwVdZlIPbpmDMgi6uEjEcStqaxqX9mazHAbURToTe8BcZZ3rncIF8zHXgH3uUg2bTXvQVLx+sAd/YMR/IMDuvtDgDCqAVLBB6QCoho3crdPNmsISeuUIrM5iZtM4qyYS50k97Q32dftjpEghupPWAV2wGgzT2qrKayzhz+1vyr2QcwcWSlLNMb1TGoEnqt38X35dNbw18T8NIiCVclXDRIcp8CokedK5qogcwuxGlGkrleUoGcdHLNah3AfdgbJecwj+ytAYtyIBsllfTGcljBFxZje7ulj5mrMfEhR4/9KFbtBy/UnMTNdV3AGNLY3Jg+Y7f13GEmwCFWFh7VzxHyCnWEFcV58Qd1vvIs7GvCFnDApe8FP3enY2BybfkoeHWqO/qoLyW7h0xl7aRk/p2+NfxigyZxLgHbKLfuFgcX457n5WMAcRwBcdcNOGqbpuc78TbFo8zl5B+iFatZdDBQM9AZ9Dr44uD4ZPzZA+ohkDi3TdiEbmq32pvq/iNjq7Rsm5/o8w21yp8RuuS8HFE+YL2PknaCxIiPTcyqx7toGvVMyAHUnG4R2Bv3VTp18quoovJ5OyAfLiBDlK4fjFSI/Wt2I8d/+XpOn2W7t2D0hUcAO5nwy7XfekiyvQwj8lZySAVQBL2TiIBZmTTu+4ECLi7qOIrPSCQUBN7pUwDX9JBnJ2SXD+UBbhedwSIzElgsnWZsCR2kQmMO6FejnQjR+LNpPVnlDdTPxaAG5QkwYvIoOPYof1fRLPx8SLiTz2zc+iMgVH+FBjSMv74+DuXfaLu4nexojDRWu2rKmSXSYMmFWzDGQkVzZ+0ArvLFnyndALbZUSHenHie8JPvIkhmKShUY+wm1fYlNjnm9Z/lVFyWdyIJCBEyKNcygrNrJGTv8jBHeBhmx35IyDvPF0Z7ICJvmI8pb1hiukiEaf/WzoCUHGs1XKSQMU52eVh4J7SjG00PkVm0/E0roti4NQOL2yNZz7y40CXHsi3Sj/LFa25z9f37mnJ2i3Y7KbAgq+zdoTf9T4Oh6pd3CdgkpC0DvS6MB+qj8C3hderw+cyayg3P8oXq6ys8Pw1zzDHFVT5QNsxx/DTSyfK9c2FhoJF7QETsGyUgH9DatWhxgyGoE8Pq5t/FA95zqRYeBvb0P7GVqlzK3gU+8mbJ9765T73/5xsIonlIaOs96TJXEzlUgsI5MiyG+/ierdU9Rq5vo11WlFJYMDcA/RE6UFFuTiOBqUeUKa/qg6GIqk+TaB1JdMaqWI9Jzv5bXlRTOjCv8m6CbSJ1MtR78WOH0uggYJTjWOtxGrkl87KfvIPU4sw7kVJbbLU6eEM59vfOvoWzo/2eyGDSTfEAhrzLBTafgRgqfGgG5eHeXiL08f3W5HawTj9y6SYzmA9vXwkdAsJvzbYoN6INCJ9BvsRi1vkQxVZCDeWAGqVV/wetCPt/UIin5rL5cVo5HQzSso1qbUul9HjSN4Mt+/hgHKkP8PGMgdYvrJ1q7F/OCdz6jy+QHKLT5rZPFjfsZMySZ4kd8obPd5FKpSwK0N8DrX6+wYuUXMF3PIsRQpn+sStoglgSSbPPvVCUGnypO8MVllVVi+JPBKn7Oew7pbp5d/KuzxNd0940jwHT3eZG5LrqAXbC9BAR46f8OYsrZXkAzYtpTpTrgBoytHwEk8W04CBqk8JxF38xRZdaOt4lh3g/awmXZCAAPDPjgoJdA1E0OqN8PU+RjdSKClA2/AnnTHXzgPK6l6L3F8OABtpUfSj68tgFhm/V1EYcIwD1Rutah8KXSyQ2xU86BEM4BQv7pE8Ps6eSqdQcjgafq+h4ongNuhDLL0L06Z5DVw90TdQJJJ52E3QSzWBJtjFdQuW0fYX21Aw8FjeVm5MszNM2SULSXgnoF7RmzWIBkc2tRzS80zDIX/tD1rY8TEwitEA6MPPGAvp5+Dz86o3O167qOcMmzZsc9U8846wHR0mieQa8YadlZvhF/QKIfnDeyJnC0VDtGPygMFfiNztH0KMcT0iV6RuKroh21rHPf5/DmWsYHcBsNNYdL7ADGai2+Oy5bSCMwqC0FQPhUCmeNbY9Csz4Ex0RxbiPwAHY5rH6XEzE5HUyQzyAAA==",
    liveLink: "https://new-star-furniture.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali%2C%20I%20am%20interested%20in%20a%20furniture%20website%20like%20New%20Star%20Furniture.%20Please%20share%20the%20details."
  },
  {
    id: 27,
    title: "Saad SMM Panel — Social Media Services Website",
    description: "Responsive social media services website with searchable service listings, platform filters, direct WhatsApp enquiries and a mobile-friendly interface.",
    tags: ["HTML5", "CSS3", "JavaScript", "SMM", "WhatsApp"],
    image: "https://saad-smm-panel.vercel.app/assets/saad-smm-logo.webp",
    liveLink: "https://saad-smm-panel.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a website like Saad SMM Panel. Please share the details."),
    price: "Sold for $5 USD",
    sold: true
  },
  {
    id: 24,
    title: "Elite Home Remodeling — Dallas, TX",
    description: "Premium home improvement website concept for a Dallas remodeling company, featuring kitchen and bathroom remodeling, roofing, flooring, painting, project gallery filters, quote form, FAQs and responsive design.",
    tags: ["HTML5", "CSS3", "JavaScript", "Home Remodeling", "USA"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    liveLink: "https://elite-home-remodeling.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a professional home remodeling website like Elite Home Remodeling. Please share the details.")
  },
  {
    id: 21,
    title: "Sorella — Premium Restaurant Website",
    description: "Elegant Italian restaurant website with smooth animations, responsive design, food menu, interactive cart, WhatsApp ordering, table reservation form and image gallery.",
    tags: ["React", "Responsive Design", "Restaurant Website", "WhatsApp"],
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85",
    liveLink: "https://premium-restaurant-website-tau.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a premium restaurant website like Sorella. Please share the details.")
  },
  {
    id: 20,
    title: "Royal Heights Real Estate",
    description: "Premium real-estate agency demo with responsive layouts, searchable property filters, listing cards and WhatsApp enquiries. Includes sample property listings and demo reviews.",
    tags: ["HTML5", "CSS3", "JavaScript", "Real Estate"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    liveLink: "https://real-estate-website-blond-theta.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in buying the Royal Heights Real Estate website for $99 USD. Please share the purchase details."),
    price: "$99 USD"
  },
  {
    id: 25,
    title: "Elite Salon — Premium Hair Salon Website",
    description: "A premium, mobile-first hair salon website featuring service and pricing pages, filtered gallery, team and about sections, customer reviews, FAQs, contact details and WhatsApp appointment requests.",
    tags: ["HTML5", "CSS3", "JavaScript", "Salon Website", "WhatsApp Booking"],
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85",
    liveLink: "https://elite-salon-demo-sand.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a premium hair salon website like Elite Salon. Please share the details.")
  },
  {
    id: 26,
    title: "Nawaz Food Products — Premium Masala Website",
    description: "A premium, mobile-first food brand website showcasing Pakistani homemade masalay across Biryani, Karahi, Qorma, Tikka and Chaat categories. Includes product filters, weight and quantity selection, responsive product cards and direct WhatsApp ordering.",
    tags: ["HTML5", "CSS3", "JavaScript", "Food Brand", "WhatsApp Ordering"],
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=85",
    liveLink: "https://nawaz-food-products-fw540ofks-mralijaan690-langs-projects.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a professional food products website like Nawaz Food Products. Please share the details.")
  },
  {
    id: 22,
    title: "Lakki Market — Buy & Sell Marketplace",
    description: "A modern OLX-style local marketplace where users can browse, search and post classified ads across mobiles, electronics, cars, property, animals, agriculture, jobs and more. Includes category filters, favourites, My Ads, seller contact and a responsive premium interface.",
    tags: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "Buy & Sell"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=85",
    liveLink: "https://lakki-market-buy-sell.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a buy and sell marketplace website like Lakki Market. Please share the details.")
  },
  {
    id: 23,
    title: "Market Explore — Premium Furniture Website",
    description: "Luxury, mobile-responsive furniture showroom website for a Rawalpindi furniture business. Features product categories, searchable collections, product detail views, related products, Jahez packages, shop location and direct WhatsApp enquiries.",
    tags: ["HTML5", "CSS3", "JavaScript", "Furniture Website", "WhatsApp"],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85",
    liveLink: "https://market-explore.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=" + encodeURIComponent("Hi Ali, I am interested in a premium furniture website like Market Explore. Please share the details.")
  },
  {
    id: 1,
    title: "Wish Me",
    description: "Beautiful birthday & anniversary wish website with animations, music player & elegant designs — built in PHP.",
    tags: ["PHP", "MySQL", "Birthday Wishes", "Animated"],
    image: "https://images.unsplash.com/photo-1697012700991-d686ce12188e?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    liveLink: "https://wishme.gt.tc/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20wish%20website%20like%20WishMe"
  },
  {
    id: 2,
    title: "PakStore",
    description: "Full-featured E-commerce store with PHP, MySQL, admin panel, cart system, order tracking & payment integration.",
    tags: ["PHP", "MySQL", "E-Commerce", "Admin Panel"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    liveLink: "https://pakstore.gt.tc/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20PakStore%20(PKR%2030%2C000)",
    price: "PKR 30,000"
  },
  {
    id: 3,
    title: "Shopizo Mall",
    description: "Full-featured e-commerce platform with cart, payments & admin dashboard — built for scale.",
    tags: ["React", "Firebase", "E-Commerce"],
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    liveLink: "https://shopizo-mall.web.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20Shopizo%20Mall"
  },
  {
    id: 4,
    title: "ToolsHub",
    description: "13+ free online calculator & converter tools, fully SEO optimized for maximum organic traffic.",
    tags: ["React", "Vite", "SEO", "Tools"],
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    liveLink: "https://calculator-seven-pi-12.vercel.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20ToolsHub"
  },
  {
    id: 5,
    title: "CalcMaster",
    description: "High-performance calculator web app with unlimited history tracking and clean UI.",
    tags: ["JavaScript", "HTML5", "CSS3"],
    image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=800&q=80",
    liveLink: "https://calcmastercom.vercel.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20CalcMaster"
  },
  {
    id: 6,
    title: "EarnTube",
    description: "Social media platform with video sharing & user profiles — YouTube-style experience.",
    tags: ["HTML", "CSS", "JavaScript", "Firebase"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    liveLink: "https://alidevtech-code.github.io/EarnTube",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20EarnTube"
  },
  {
    id: 7,
    title: "AutoMine",
    description: "Automated PKR mining platform with real-time rewards system & full admin panel.",
    tags: ["React", "Firebase", "Real-time"],
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&q=80",
    liveLink: "https://auto-mining-bbceb.web.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20AutoMine"
  },
  {
    id: 8,
    title: "Qoinly Game",
    description: "Interactive play & earn web game platform — engaging, rewarding, and fully gamified.",
    tags: ["React", "Firebase", "Gaming"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    liveLink: "https://qoinly.web.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20Qoinly"
  },
  {
    id: 9,
    title: "FoodFly",
    description: "Online food delivery platform with real-time order tracking and restaurant listings.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    liveLink: "https://alidevtech-code.github.io/FoodFly",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20project%20like%20FoodFly"
  },
  {
    id: 10,
    title: "Al Chishti Dawakhana",
    description: "Herbal medicine platform with online consultation booking system for a traditional clinic.",
    tags: ["React", "Vercel", "Booking"],
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    liveLink: "https://al-chishti-dawakhana.vercel.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20similar%20medical%20website"
  },
  {
    id: 11,
    title: "PromptMaster AI",
    description: "AI prompt generator with multiple creative styles & one-click clipboard support.",
    tags: ["React", "AI", "Vercel"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    liveLink: "https://promptmaster-ai-generator-pro.vercel.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20an%20AI%20tool%20website"
  },
  {
    id: 12,
    title: "URL Security Scanner",
    description: "Real-time URL threat detection & phishing analyzer — keep your browsing safe.",
    tags: ["React", "Security", "API"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    liveLink: "https://url-security-scanner-dusky.vercel.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20security%20tool%20website"
  },
  {
    id: 13,
    title: "PakMobile Store",
    description: "Modern mobile phone store with WhatsApp cart, brand filters & real-time search.",
    tags: ["React", "Tailwind", "WhatsApp API"],
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80",
    liveLink: "https://pak-mobile-store-two.vercel.app",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20mobile%20store%20website"
  },
  {
    id: 14,
    title: "CryptoKombat Bot",
    description: "Hamster Kombat style Telegram airdrop bot with TON wallet, auto play & referral system.",
    tags: ["Telegram Bot", "TON", "Crypto"],
    image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=800&q=80",
    liveLink: "https://t.me/CryptoKombatairdrop_bot",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20Telegram%20bot"
  },
  {
    id: 15,
    title: "AuraPK Perfume Store",
    description: "Premium luxury fragrance store with white-glass UI and direct WhatsApp ordering system.",
    tags: ["HTML5", "Tailwind CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
    liveLink: "https://aura-pk.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20the%20AuraPK%20perfume%20store%20website"
  },
  {
    id: 16,
    title: "Fun Tools International",
    description: "A 5-in-1 entertainment suite featuring a Love Calculator, Roast Generator, and WhatsApp Tone Analyzer with a modern responsive UI.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    liveLink: "https://fun-tools.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali,%20I%20want%20to%20order%20a%20fun%20tools%20website%20like%20Fun%20Tools%20International"
  },
  {
    id: 17,
    title: "Dr. Shahbaz Hussain Veterinary Clinic",
    description: "Professional veterinary website built for Dr. Shahbaz Hussain, presenting veterinary care services and clinic information in a responsive, easy-to-use layout.",
    tags: ["React", "Vercel", "Veterinary Website"],
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1000&q=75&auto=format&fit=crop",
    liveLink: "https://dr-shahbaz-hussain-veterinary.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali%2C%20I%20want%20a%20professional%20veterinary%20website%20like%20Dr.%20Shahbaz%20Hussain%27s%20website"
  },
  {
    id: 18,
    title: "Game Zone ALi",
    description: "A browser-based gaming hub featuring interactive games in a clean, responsive experience.",
    tags: ["HTML", "CSS", "JavaScript", "Gaming"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80",
    liveLink: "https://game-zone-ali.vercel.app/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali%2C%20I%20want%20a%20gaming%20website%20like%20Game%20Zone"
  },
  {
    id: 19,
    title: "NexGen E-Commerce Demo",
    description: "A modern online shopping demo with product browsing and a responsive storefront layout.",
    tags: ["E-Commerce", "HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900&q=80",
    liveLink: "https://alidevtech-code.github.io/nexgen-ecommerce-demo/",
    orderLink: "https://wa.me/923063159899?text=Hi%20Ali%2C%20I%20want%20an%20e-commerce%20website%20like%20NexGen"
  }

];