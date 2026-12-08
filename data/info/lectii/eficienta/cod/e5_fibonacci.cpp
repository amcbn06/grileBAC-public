#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("efic.in");
long long memo[60];
int apeluri, apeluriMemo;

long long fibRec(int n)
{
    apeluri++;
    if (n < 2) return n;
    return fibRec(n - 1) + fibRec(n - 2);
}

long long fibMemo(int n)                // fiecare valoare se calculeaza o singura data
{
    apeluriMemo++;
    if (n < 2) return n;
    if (memo[n] != 0) return memo[n];
    memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
    return memo[n];
}

int main()
{
    int n;
    fin >> n;                           // 1 <= n <= 35
    cout << "recursiv: " << fibRec(n) << " apeluri: " << apeluri << "\n";

    long long a = 0, b = 1;             // iterativ: doua variabile
    int pasi = 0;
    for (int i = 2; i <= n; i++)
    {
        long long c = a + b;
        a = b;
        b = c;
        pasi++;
    }
    cout << "iterativ: " << b << " pasi: " << pasi << "\n";
    cout << "memorat: " << fibMemo(n) << " apeluri: " << apeluriMemo << "\n";
    return 0;
}
